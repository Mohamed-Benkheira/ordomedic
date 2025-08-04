<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Scout\Searchable;


class PrescriptionMedicine extends Model
{
    use HasFactory;

    protected $table = 'prescription_medicine';


    protected $fillable = [
        'prescription_id',
        'group_id',
        'medicine_id',

        // Overridable fields copied from the Medicine model
        'name',
        'substance',
        'form',
        'packaging',
        'route',
        'dosage',
        'frequency',
        'duration',
        'quantity',
        'more_info',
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
        return $this->belongsTo(PrescriptionMedicineGroup::class, 'group_id'); //changed
    }




}
