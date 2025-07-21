<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;


class PrescriptionMedicineGroup extends Model
{
    use HasFactory;

    protected $fillable = ['prescription_id', 'note'];

    public function prescription()
    {
        return $this->belongsTo(Prescription::class);
    }

    public function medicines()
    {
        return $this->hasMany(PrescriptionMedicine::class, 'group_id');
    }
}
