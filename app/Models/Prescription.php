<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Searchable;

class Prescription extends Model
{
    use HasFactory, SoftDeletes, Searchable;

    protected $fillable = ['illness', 'category', 'more_info', 'user_id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function medicineGroups()
    {
        return $this->hasMany(PrescriptionMedicineGroup::class);
    }

    public function prescriptionMedicines()
    {
        return $this->hasMany(PrescriptionMedicine::class);
    }
    public function toSearchableArray(): array
    {
        // Eager load relationships needed for search to prevent N+1 queries
        // Corrected: 'medicineGroups.medicines.medicine' (using 'medicines' as defined in PrescriptionMedicineGroup)

        // Collect all medicine names and details associated with this prescription
        $allMedicineNames = $this->medicineGroups
            ->flatMap(fn($group) => $group->medicines->pluck('medicine.name')) // <-- CHANGE IS HERE
            ->unique()
            ->filter() // Remove any nulls
            ->implode(' '); // Join into a single string for better searchability

        $allMedicineDetails = $this->medicineGroups
            ->flatMap(fn($group) => $group->medicines->map(function ($pm) { // <-- CHANGE IS HERE
                // Combine pivot data with medicine name
                $details = [];
                if ($pm->dosage_mg)
                    $details[] = $pm->dosage_mg;
                if ($pm->form)
                    $details[] = $pm->form;
                if ($pm->route_of_administration)
                    $details[] = $pm->route_of_administration;
                if ($pm->frequency)
                    $details[] = $pm->frequency;
                if ($pm->duration)
                    $details[] = $pm->duration;
                if ($pm->quantity)
                    $details[] = $pm->quantity;
                if ($pm->medicine && $pm->medicine->name)
                    $details[] = $pm->medicine->name; // Add medicine name
    
                return implode(' ', $details);
            }))
            ->unique()
            ->filter() // Remove any empty strings
            ->implode(' ');

        // Collect all notes from medicine groups
        $groupNotes = $this->medicineGroups->pluck('note')
            ->filter() // Remove null notes
            ->implode(' ');

        return [
            'id' => (string) $this->id, // MeiliSearch often prefers string IDs
            'type' => 'prescription', // Helps identify result type on frontend
            'illness' => $this->illness,
            'category' => $this->category,
            'more_info' => $this->more_info,
            'user_name' => $this->user->name ?? null, // Include user's name
            'user_email' => $this->user->email ?? null, // Include user's email
            'all_medicine_names' => $allMedicineNames, // All related medicine names
            'all_medicine_details' => $allMedicineDetails, // All related medicine details (dosage, form etc.)
            'group_notes' => $groupNotes, // All related group notes
        ];
    }
}