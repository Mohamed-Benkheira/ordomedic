<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Scout\Searchable;



class Medicine extends Model
{
    use HasFactory, Searchable;

    protected $fillable = [
        'name',
        'substance',
        'form',
        'route',
        'dosage',
        'packaging',
        'marketing_status',
        'authorization_status',
        'manufacturer',
        'country_of_origin',
        'is_user_created',
        'created_by',
        'is_verified',
    ];

    public function prescriptionMedicine()
    {
        return $this->hasMany(PrescriptionMedicine::class);
    }
    public function toSearchableArray(): array
    {
        return [
            'id' => (string) $this->id,
            'type' => 'medicine',
            'name' => $this->name,
            // You can add more fields here if your medicines table grows
            // For example: 'brand' => $this->brand, 'description' => $this->description
        ];
    }
}
