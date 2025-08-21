<?php

namespace Database\Factories;

use App\Models\RegionalDepartment;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\StrategicPlan>
 */
class StrategicPlanFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $types = ['renstra', 'renja', 'action_plan', 'rpjmd', 'rkpd'];
        $statuses = ['draft', 'approved', 'active', 'completed'];
        
        $startDate = fake()->dateTimeBetween('-2 years', 'now');
        $endDate = fake()->dateTimeBetween($startDate, '+3 years');

        return [
            'regional_department_id' => RegionalDepartment::factory(),
            'title' => fake()->sentence(6),
            'description' => fake()->paragraph(3),
            'type' => fake()->randomElement($types),
            'start_date' => $startDate,
            'end_date' => $endDate,
            'status' => fake()->randomElement($statuses),
        ];
    }
}