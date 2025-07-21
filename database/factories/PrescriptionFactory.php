<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;
/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Prescription>
 */
class PrescriptionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'illness' => $this->faker->word(),
            'category' => $this->faker->randomElement(['Infectious', 'Chronic', 'Acute']),
            'more_info' => $this->faker->sentence(10),
            'user_id' => User::factory(),
        ];
    }
}
