<?php

namespace Database\Factories;

use App\Models\RegionalDepartment;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Evaluation>
 */
class EvaluationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $evaluationTypes = ['internal', 'external', 'thematic'];
        $statuses = ['planning', 'ongoing', 'completed', 'reviewed'];
        
        return [
            'regional_department_id' => RegionalDepartment::factory(),
            'evaluator_id' => User::factory(),
            'title' => fake()->sentence(5),
            'description' => fake()->paragraph(3),
            'evaluation_date' => fake()->dateTimeBetween('-1 year', 'now'),
            'evaluation_type' => fake()->randomElement($evaluationTypes),
            'score' => fake()->randomFloat(2, 60, 100),
            'status' => fake()->randomElement($statuses),
            'findings' => [
                fake()->sentence(8),
                fake()->sentence(6),
                fake()->sentence(10),
            ],
            'recommendations' => [
                fake()->sentence(12),
                fake()->sentence(8),
                fake()->sentence(10),
            ],
        ];
    }
}