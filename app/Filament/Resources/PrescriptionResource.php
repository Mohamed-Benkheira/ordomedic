<?php

namespace App\Filament\Resources;

use Filament\Tables;
use Filament\Tables\Table;
use App\Filament\Resources\PrescriptionResource\Pages;
use App\Models\Prescription;
use App\Models\Medicine;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Forms\Set;
use Filament\Resources\Resource;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Filament\Tables\Columns\TextColumn;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Filament\Facades\Filament;


use App\Filament\Resources\PrescriptionResource\RelationManagers;

use Illuminate\Support\Str;


class PrescriptionResource extends Resource
{
    protected static ?string $model = Prescription::class;
    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Prescription Information')
                ->schema([
                    Forms\Components\TextInput::make('illness')->required()->maxLength(255),
                    Forms\Components\Select::make('category')
                        ->options(['Acute' => 'Acute', 'Chronic' => 'Chronic', 'Infectious' => 'Infectious'])
                        ->required(),
                    Forms\Components\Textarea::make('more_info')->columnSpanFull(),
                ]),

            Forms\Components\Section::make('Medicine Groups')
                ->schema([
                    Forms\Components\Repeater::make('medicineGroups')
                        ->relationship('medicineGroups')
                        ->schema([
                            Forms\Components\Textarea::make('note')
                                ->label('Group Note')
                                ->columnSpanFull(),

                            Forms\Components\Repeater::make('medicines')

                                ->relationship('medicines')
                                ->mutateRelationshipDataBeforeCreateUsing(function (array $data, $record) {
                                    return array_merge($data, [
                                        'prescription_id' => $record->prescription_id ?? $record->prescription->id ?? null,
                                    ]);
                                })
                                ->mutateRelationshipDataBeforeSaveUsing(function (array $data, $record) {
                                    return array_merge($data, [
                                        'prescription_id' => $record->prescription_id ?? $record->prescription->id ?? null,
                                    ]);
                                })
                                ->schema([
                                    Forms\Components\Select::make('medicine_id')
                                        ->label('Medicine')
                                        ->searchable()
                                        ->options([])
                                        ->getSearchResultsUsing(
                                            fn(string $query) =>
                                            Medicine::query()
                                                ->where('name', 'like', "%{$query}%")
                                                ->orWhere('substance', 'like', "%{$query}%")
                                                ->limit(20)
                                                ->get()
                                                ->mapWithKeys(fn($med) => [$med->id => implode(' - ', array_filter([$med->name, $med->dosage, $med->form]))])
                                        )
                                        ->getOptionLabelUsing(fn($value) => Medicine::find($value)?->name ?? 'Unknown')
                                        ->reactive()
                                        ->afterStateUpdated(function ($state, Set $set) {
                                            $med = Medicine::find($state);
                                            if (!$med)
                                                return;
                                            $set('name', strtolower($med->name));
                                            $set('substance', strtolower($med->substance));
                                            $set('form', strtolower($med->form));
                                            $set('dosage', strtolower($med->dosage));
                                            $set('packaging', strtolower($med->packaging));
                                            $set('route', null);
                                            $set('frequency', null);
                                            $set('duration', null);
                                            $set('quantity', null);
                                        }),

                                    Forms\Components\TextInput::make('name'),
                                    Forms\Components\TextInput::make('substance')->placeholder('Optional'),
                                    Forms\Components\TextInput::make('form')->placeholder('Optional'),
                                    Forms\Components\TextInput::make('dosage')->placeholder('Optional'),
                                    Forms\Components\TextInput::make('packaging')->placeholder('Optional'),
                                    Forms\Components\Select::make('route')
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
                                ->itemLabel(fn(array $state) => $state['name'] ?? 'New Medicine')
                                ->collapsible()
                                ->collapsed()
                                ->cloneable()
                                ->addActionLabel('Add Medicine to Group'),
                        ])
                        ->columns(1)
                        ->itemLabel(
                            fn(array $state) =>
                            collect($state['medicines'] ?? [])->pluck('name')->filter()->implode(', ') ?: 'Medicine Group'
                        )
                        ->collapsible()
                        ->collapsed()
                        ->cloneable()
                        ->addActionLabel('Add Medicine Group'),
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
        return parent::getEloquentQuery()->withoutGlobalScopes([SoftDeletingScope::class]);
    }

    public static function getRelations(): array
    {
        return [];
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
