<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Prescription;
use App\Models\Medicine;
use App\Models\PrescriptionMedicineGroup;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PrescriptionMedicine>
 */
class PrescriptionMedicineFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'prescription_id' => Prescription::factory(),
            'medicine_id' => Medicine::factory(),
            'group_id' => PrescriptionMedicineGroup::factory(),

            'dosage_mg' => $this->faker->randomElement(['250mg', '500mg', '1000mg']),
            'form' => $this->faker->randomElement(['Tablet', 'Capsule', 'Syrup']),
            'route_of_administration' => $this->faker->randomElement(['Oral', 'Intravenous']),
            'frequency' => $this->faker->randomElement(['Once a day', 'Twice a day', '3 times/day']),
            'duration' => $this->faker->randomElement(['5 days', '7 days', '10 days']),
            'quantity' => (string) $this->faker->numberBetween(5, 30),
            'more_info' => $this->faker->optional()->sentence(),
        ];
    }
}
