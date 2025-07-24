<?php

namespace App\Filament\Resources;

use App\Filament\Resources\PrescriptionResource\Pages;
use App\Filament\Resources\PrescriptionResource\RelationManagers;
use App\Models\Prescription;
use App\Models\Medicine;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Illuminate\Support\Str;

class PrescriptionResource extends Resource
{
    protected static ?string $model = Prescription::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\Section::make('Prescription Information')
                    ->schema([
                        Forms\Components\TextInput::make('illness')
                            ->required()
                            ->maxLength(255),
                        Forms\Components\Select::make('category')
                            ->options([
                                'Acute' => 'Acute',
                                'Chronic' => 'Chronic',
                                'Infectious' => 'Infectious',
                            ]),
                        Forms\Components\Textarea::make('more_info')
                            ->columnSpanFull(),

                    ]),

                Forms\Components\Section::make('Medicine Groups')
                    ->schema([
                        Forms\Components\Repeater::make('medicineGroups')
                            ->relationship()
                            ->schema([
                                Forms\Components\Textarea::make('note')
                                    ->label('Group Note')
                                    ->columnSpanFull(),

                                // Nested repeater for medicines in this group
                                Forms\Components\Repeater::make('medicines')
                                    ->relationship()
                                    ->schema([
                                        // medicine_id
                                        Forms\Components\Select::make('medicine_id')
                                            ->label('Medicine')
                                            ->searchable()
                                            ->options([]) // Don't preload options
                                            ->getSearchResultsUsing(function (string $query) {
                                                return Medicine::query()
                                                    ->where('name', 'like', "%{$query}%")
                                                    ->orWhere('substance', 'like', "%{$query}%")
                                                    ->orWhere('packaging', 'like', "%{$query}%") // ✅ Now searchable by packaging too
                                                    ->limit(20)
                                                    ->get()
                                                    ->mapWithKeys(fn($medicine) => [
                                                        $medicine->id => implode(' - ', array_filter([
                                                            $medicine->name,
                                                            $medicine->dosage,
                                                            $medicine->form,
                                                        ]))
                                                    ]);
                                            })
                                            ->getOptionLabelUsing(function ($value) {
                                                return Medicine::find($value)?->name ?? 'Unknown';
                                            })
                                            ->reactive() // Optional: ensures immediate label update

                                            ->createOptionForm([
                                                Forms\Components\TextInput::make('name')->required(),
                                                Forms\Components\TextInput::make('substance')->label('Substance'),
                                                Forms\Components\TextInput::make('form')->label('Form'),
                                                Forms\Components\TextInput::make('dosage')->label('Dosage'),
                                                Forms\Components\TextInput::make('packaging')->label('Packaging'),
                                                Forms\Components\TextInput::make('manufacturer')->label('Manufacturer'),
                                                Forms\Components\TextInput::make('country_of_origin')->label('Country of Origin'),
                                            ])
                                            ->createOptionUsing(function (array $data) {
                                                $data['is_user_created'] = true;
                                                return Medicine::create($data)->id;
                                            })
                                            ->live()
                                            ->afterStateUpdated(function ($state, Forms\Set $set) {
                                                $medicine = Medicine::find($state);
                                                if (!$medicine)
                                                    return;
                                                // Pre-fill defaults from medicine
                                                $set('name', $medicine->name);
                                                $set('substance', $medicine->substance);
                                                $set('form', $medicine->form);
                                                $set('dosage_mg', $medicine->dosage);
                                                $set('packaging', $medicine->packaging);
                                                $set('route_of_administration', null);
                                                $set('frequency', null);
                                                $set('duration', null);
                                                $set('quantity', null);
                                            }),

                                        // Fields copied from medicine (editable)
                                        Forms\Components\Hidden::make('name'),
                                        Forms\Components\TextInput::make('substance')->label('Substance')->placeholder('Optional')->hintColor('gray'),
                                        Forms\Components\TextInput::make('form')->label('Form')->placeholder('Optional')->hintColor('gray'),
                                        Forms\Components\TextInput::make('dosage_mg')->label('Dosage (mg)')->placeholder('Optional'),
                                        Forms\Components\TextInput::make('packaging')->label('Packaging')->placeholder('Optional')->hintColor('gray'),

                                        // Patient-specific
                                        Forms\Components\Select::make('route_of_administration')
                                            ->options([
                                                'Oral' => 'Oral',
                                                'Topical' => 'Topical',
                                                'Subcutaneous' => 'Subcutaneous',
                                                'Intramuscular' => 'Intramuscular',
                                                'Intravenous' => 'Intravenous',
                                                'Inhalation' => 'Inhalation',
                                                'Rectal' => 'Rectal',
                                                'Sublingual' => 'Sublingual',
                                            ])
                                            ->placeholder('Optional'),
                                        Forms\Components\TextInput::make('frequency')->placeholder('e.g., Twice daily'),
                                        Forms\Components\TextInput::make('duration')->placeholder('e.g., 7 days'),
                                        Forms\Components\TextInput::make('quantity')->numeric()->placeholder('Number of units'),
                                        Forms\Components\Textarea::make('more_info')->label('Additional Instructions')->columnSpanFull(),
                                    ])
                                    ->columns(2)
                                    ->itemLabel(
                                        fn(array $state): ?string =>
                                        $state['name'] ?? Medicine::find($state['medicine_id'])?->name ?? 'New Medicine'
                                    )
                                    ->collapsible()
                                    ->collapsed()
                                    ->cloneable()
                                    ->addActionLabel('Add Medicine to Group')

                            ])
                            ->columns(1)
                            ->itemLabel(function (array $state): ?string {
                                $names = collect($state['medicines'] ?? [])
                                    ->pluck('name')
                                    ->filter()
                                    ->implode(', ');



                                return $names ?: 'Medicine Group';
                            })
                            ->collapsible()
                            ->collapsed()
                            ->cloneable()
                            ->addActionLabel('Add Medicine Group')
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('illness')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('category')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('user.name')
                    ->label('Created by')
                    ->searchable()
                    ->sortable(),
                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('category')
                    ->options([
                        'Acute' => 'Acute',
                        'Chronic' => 'Chronic',
                        'Infectious' => 'Infectious',
                    ]),
                Tables\Filters\TrashedFilter::make(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
                Tables\Actions\RestoreAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                    Tables\Actions\RestoreBulkAction::make(),
                    Tables\Actions\ForceDeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery()
            ->withoutGlobalScopes([
                SoftDeletingScope::class,
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListPrescriptions::route('/'),
            'create' => Pages\CreatePrescription::route('/create'),
            'edit' => Pages\EditPrescription::route('/{record}/edit'),
        ];
    }
}