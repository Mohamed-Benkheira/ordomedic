<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Prescription;
/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PrescriptionMedicineGroup>
 */
class PrescriptionMedicineGroupFactory extends Factory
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
            'note' => $this->faker->optional()->sentence(),
        ];
    }
}
