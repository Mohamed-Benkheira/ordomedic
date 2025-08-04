<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Prescription;
use App\Models\PrescriptionMedicineGroup;
use App\Models\PrescriptionMedicine;
use App\Models\Medicine;
use App\Models\User;

class PrescriptionSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure there's at least one user
        $user = User::first() ?? User::factory()->create([
            'name' => 'Seeder Doctor',
            'email' => 'seeder@doctor.com',
        ]);

        // Create a prescription
        $prescription = Prescription::create([
            'illness' => 'Type 2 Diabetes',
            'category' => 'Chronic',
            'more_info' => 'Patient should monitor blood sugar regularly',
            'user_id' => $user->id,
        ]);

        // Create a group under that prescription
        $group = PrescriptionMedicineGroup::create([
            'prescription_id' => $prescription->id,
            'note' => 'Morning Medication Group',
        ]);

        // Fetch 3 existing medicines
        $medicines = Medicine::inRandomOrder()->take(3)->get();

        // Create prescription_medicine entries
        foreach ($medicines as $medicine) {
            PrescriptionMedicine::create([
                'prescription_id' => $prescription->id,
                'group_id' => $group->id,
                'medicine_id' => $medicine->id,
                'name' => $medicine->name,
                'substance' => $medicine->substance,
                'form' => $medicine->form,
                'dosage' => $medicine->dosage ?? '500mg',
                'packaging' => $medicine->packaging ?? 'B/30',
                'route' => 'Oral',
                'frequency' => 'Twice daily',
                'duration' => '14 days',
                'quantity' => 10,
                'more_info' => 'Take after meals',
            ]);
        }

        $this->command->info('✅ Prescription with group and medicines seeded.');
    }
}
