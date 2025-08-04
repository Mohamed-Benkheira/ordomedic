<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MedicineReference extends Model
{
    use HasFactory;

    protected $fillable = [
        'registration_number',
        'code',
        'dci',
        'brand_name',
        'form',
        'dosage',
        'conditionnement',
        'list',
        'obs',
        'holder_lab',
        'holder_country',
        'initial_registration_date',
        'final_registration_date',
        'type',
        'status',
        'stability_duration',
    ];

    protected $casts = [
        'initial_registration_date' => 'date',
        'final_registration_date' => 'date',
    ];
}
