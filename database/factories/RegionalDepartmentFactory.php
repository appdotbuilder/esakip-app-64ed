<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\RegionalDepartment>
 */
class RegionalDepartmentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $departments = [
            ['name' => 'Dinas Pendidikan', 'code' => 'DIKNAS'],
            ['name' => 'Dinas Kesehatan', 'code' => 'DINKES'],
            ['name' => 'Dinas Pekerjaan Umum dan Penataan Ruang', 'code' => 'PUPR'],
            ['name' => 'Dinas Sosial', 'code' => 'DINSOS'],
            ['name' => 'Dinas Lingkungan Hidup', 'code' => 'DLH'],
            ['name' => 'Dinas Pariwisata', 'code' => 'DISPAR'],
            ['name' => 'Badan Perencanaan Pembangunan Daerah', 'code' => 'BAPPEDA'],
        ];

        $department = fake()->randomElement($departments);

        return [
            'name' => $department['name'],
            'code' => $department['code'] . '-' . fake()->unique()->randomNumber(3),
            'head_of_department' => fake()->name(),
            'description' => fake()->sentence(10),
            'status' => fake()->randomElement(['active', 'inactive']),
        ];
    }
}