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
                                        Forms\Components\Select::make('medicine_id')
                                            ->label('Medicine')
                                            ->options(Medicine::query()->pluck('name', 'id'))
                                            ->searchable()
                                            ->required()
                                            ->live()
                                            ->afterStateUpdated(function ($state, Forms\Set $set) {
                                                $medicine = Medicine::find($state);
                                                if ($medicine) {
                                                    $set('name', $medicine->name);
                                                }
                                            }),
                                        Forms\Components\Hidden::make('name'),
                                        Forms\Components\TextInput::make('dosage_mg')
                                            ->label('Dosage (mg)')
                                            ->required(),
                                        Forms\Components\Select::make('form')
                                            ->options([
                                                'Tablet' => 'Tablet',
                                                'Capsule' => 'Capsule',
                                                'Syrup' => 'Syrup',
                                                'Injection' => 'Injection',
                                                'Suppository' => 'Suppository',
                                                'Drops' => 'Drops',
                                            ])
                                            ->required(),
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
                                            ->required(),
                                        Forms\Components\TextInput::make('frequency')
                                            ->required()
                                            ->placeholder('e.g., Twice daily'),
                                        Forms\Components\TextInput::make('duration')
                                            ->required()
                                            ->placeholder('e.g., 7 days'),
                                        Forms\Components\TextInput::make('quantity')
                                            ->required()
                                            ->numeric(),
                                        Forms\Components\Textarea::make('more_info')
                                            ->label('Additional Instructions')
                                            ->columnSpanFull(),
                                    ])
                                    ->columns(3)
                                    ->itemLabel(fn(array $state): ?string =>
                                        $state['name'] ?? Medicine::find($state['medicine_id'])?->name ?? 'New Medicine')
                                    ->collapsible()
                                    ->collapsed()
                                    ->cloneable()
                                    ->addActionLabel('Add Medicine to Group'),
                            ])
                            ->columns(1)
                            ->itemLabel(fn(array $state): ?string =>
                                $state['note'] ? 'Group: ' . Str::limit($state['note'], 30) : 'Medicine Group')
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