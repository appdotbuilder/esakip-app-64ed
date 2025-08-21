<?php

namespace Database\Factories;

use App\Models\StrategicPlan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\PerformanceIndicator>
 */
class PerformanceIndicatorFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $measurementTypes = ['output', 'outcome', 'impact'];
        $units = ['Persen', 'Jumlah', 'Orang', 'Unit', 'Dokumen', 'Program', 'Kegiatan'];
        
        $targetValue = fake()->randomFloat(2, 50, 1000);
        $currentValue = fake()->randomFloat(2, 0, $targetValue * 1.2);

        return [
            'strategic_plan_id' => StrategicPlan::factory(),
            'name' => fake()->sentence(4),
            'description' => fake()->paragraph(2),
            'unit_of_measure' => fake()->randomElement($units),
            'target_value' => $targetValue,
            'current_value' => $currentValue,
            'measurement_type' => fake()->randomElement($measurementTypes),
            'cascading_data' => null,
        ];
    }
}