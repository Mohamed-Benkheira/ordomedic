<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Scout\Searchable;



class Medicine extends Model
{
    use HasFactory, Searchable;

    protected $fillable = ['name'];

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
