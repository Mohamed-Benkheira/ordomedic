<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Prescription;
use App\Models\Medicine;
use App\Models\PrescriptionMedicine;
use App\Models\PrescriptionMedicineGroup;

class PrescriptionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create 20 medicines globally
        $medicines = Medicine::factory()->count(20)->create();

        // Create 5 prescriptions
        Prescription::factory()
            ->count(20)
            ->create()
            ->each(function ($prescription) use ($medicines) {
                // For each prescription, create 2-4 medicine groups
                $groups = PrescriptionMedicineGroup::factory()
                    ->count(rand(2, 4))
                    ->create(['prescription_id' => $prescription->id]);

                foreach ($groups as $group) {
                    // For each group, attach 1–3 medicines
                    $groupMeds = $medicines->random(rand(1, 3));

                    foreach ($groupMeds as $medicine) {
                        PrescriptionMedicine::create([
                            'prescription_id' => $prescription->id,
                            'group_id' => $group->id,
                            'medicine_id' => $medicine->id,

                            'dosage_mg' => fake()->randomElement(['250mg', '500mg']),
                            'form' => fake()->randomElement(['Tablet', 'Capsule']),
                            'route_of_administration' => 'Oral',
                            'frequency' => 'Twice a day',
                            'duration' => '7 days',
                            'quantity' => '14',
                            'more_info' => fake()->optional()->sentence(),
                        ]);
                    }
                }
            });
    }

}
