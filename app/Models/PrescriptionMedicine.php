<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;


class PrescriptionMedicine extends Model
{
    use HasFactory;

    protected $table = 'prescription_medicine';


    protected $fillable = [
        'prescription_id',
        'medicine_id',
        'group_id',
        'dosage_mg',
        'form',
        'route_of_administration',
        'frequency',
        'duration',
        'quantity',
        'more_info'
    ];

    public function prescription()
    {
        return $this->belongsTo(Prescription::class);
    }

    public function medicine()
    {
        return $this->belongsTo(Medicine::class);
    }

    public function group()
    {
        return $this->belongsTo(PrescriptionMedicineGroup::class);
    }
}
