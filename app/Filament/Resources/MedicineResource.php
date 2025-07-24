<?php

namespace App\Filament\Resources;

use App\Filament\Resources\MedicineResource\Pages;
use App\Models\Medicine;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class MedicineResource extends Resource
{
    protected static ?string $model = Medicine::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\Section::make('Basic Info')->schema([
                Forms\Components\TextInput::make('name')->label('Brand Name')->required(),
                Forms\Components\TextInput::make('substance')->label('Substance (DCI)')->nullable(),
                Forms\Components\TextInput::make('form')->label('Form')->nullable(),
                Forms\Components\TextInput::make('dosage')->label('Dosage')->nullable(),
                Forms\Components\TextInput::make('packaging')->label('Packaging')->nullable(),
            ])->columns(2),

            Forms\Components\Section::make('Regulatory')->schema([
                Forms\Components\TextInput::make('authorization_status')->label('Authorization Type')->nullable(),
                Forms\Components\TextInput::make('marketing_status')->label('Marketing Status')->nullable(),
                Forms\Components\DatePicker::make('authorization_date')->label('Authorization Date')->nullable(),
                Forms\Components\TextInput::make('stability_duration')->label('Stability Duration')->nullable(),
            ])->columns(2),

            Forms\Components\Section::make('Manufacturer')->schema([
                Forms\Components\TextInput::make('manufacturer')->label('Manufacturer')->nullable(),
                Forms\Components\TextInput::make('country_of_origin')->label('Country of Origin')->nullable(),
            ])->columns(2),

            Forms\Components\Section::make('Meta')->schema([
                Forms\Components\Toggle::make('is_user_created')->label('Created by Admin')->disabled(),
                Forms\Components\TextInput::make('created_by')->nullable()->disabled(),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table->columns([
            Tables\Columns\TextColumn::make('name')->label('Brand Name')->searchable()
            ,
            Tables\Columns\TextColumn::make('substance')->limit(15)->label('Substance')->searchable()
            ,
            Tables\Columns\TextColumn::make('form')->limit(15)->sortable()
            ,
            Tables\Columns\TextColumn::make('dosage')->limit(15)->sortable()
            ,
            Tables\Columns\TextColumn::make('packaging')->toggleable(isToggledHiddenByDefault: true)->limit(15)->sortable()
            ,
            Tables\Columns\TextColumn::make('authorization_status')->toggleable(isToggledHiddenByDefault: true)->label('Auth. Type')->sortable()
            ,
            Tables\Columns\TextColumn::make('marketing_status')->toggleable(isToggledHiddenByDefault: true)->sortable()
            ,
            Tables\Columns\TextColumn::make('authorization_date')->toggleable(isToggledHiddenByDefault: true)->date()->label('Auth. Date')->sortable()
            ,
            Tables\Columns\TextColumn::make('manufacturer')->toggleable(isToggledHiddenByDefault: true)->sortable()->limit(20)
            ,
            Tables\Columns\TextColumn::make('country_of_origin')->toggleable(isToggledHiddenByDefault: true)->label('Origin')->sortable()
            ,
            Tables\Columns\IconColumn::make('is_user_created')->boolean()->label('Custom?')->sortable()
            ,
        ])
            ->defaultSort('is_user_created')
            ->filters([])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListMedicines::route('/'),
            'create' => Pages\CreateMedicine::route('/create'),
            'edit' => Pages\EditMedicine::route('/{record}/edit'),
        ];
    }
}
