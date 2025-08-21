<?php

namespace Database\Seeders;

use App\Models\RegionalDepartment;
use App\Models\StrategicPlan;
use App\Models\PerformanceIndicator;
use App\Models\Evaluation;
use App\Models\User;
use Illuminate\Database\Seeder;

class ESakipSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create evaluator users
        $evaluators = User::factory(3)->create();

        // Create regional departments with their related data
        $departments = [
            [
                'name' => 'Dinas Pendidikan',
                'code' => 'DIKNAS-001',
                'head_of_department' => 'Dr. Ahmad Syaifudin, M.Pd',
                'description' => 'Bertanggung jawab dalam penyelenggaraan pendidikan di daerah',
                'status' => 'active'
            ],
            [
                'name' => 'Dinas Kesehatan',
                'code' => 'DINKES-002',
                'head_of_department' => 'dr. Siti Rahayu, M.Kes',
                'description' => 'Menyelenggarakan urusan pemerintahan bidang kesehatan',
                'status' => 'active'
            ],
            [
                'name' => 'Dinas Pekerjaan Umum dan Penataan Ruang',
                'code' => 'PUPR-003',
                'head_of_department' => 'Ir. Budi Santoso, M.T',
                'description' => 'Menyelenggarakan urusan pemerintahan bidang pekerjaan umum',
                'status' => 'active'
            ],
            [
                'name' => 'Badan Perencanaan Pembangunan Daerah',
                'code' => 'BAPPEDA-004',
                'head_of_department' => 'Drs. Hendra Wijaya, M.Si',
                'description' => 'Perencanaan pembangunan dan penelitian pengembangan daerah',
                'status' => 'active'
            ],
            [
                'name' => 'Dinas Sosial',
                'code' => 'DINSOS-005',
                'head_of_department' => 'Dra. Rina Marlina, M.AP',
                'description' => 'Menyelenggarakan urusan pemerintahan bidang sosial',
                'status' => 'active'
            ],
        ];

        foreach ($departments as $deptData) {
            $department = RegionalDepartment::create($deptData);

            // Create strategic plans for each department
            $planTypes = ['renstra', 'renja', 'action_plan'];
            foreach ($planTypes as $type) {
                $plan = StrategicPlan::create([
                    'regional_department_id' => $department->id,
                    'title' => $this->getStrategicPlanTitle($department->name, $type),
                    'description' => $this->getStrategicPlanDescription($type),
                    'type' => $type,
                    'start_date' => now()->startOfYear(),
                    'end_date' => now()->endOfYear()->addYears($type === 'renstra' ? 4 : 0),
                    'status' => 'active',
                ]);

                // Create performance indicators for each plan
                for ($i = 1; $i <= random_int(2, 4); $i++) {
                    PerformanceIndicator::create([
                        'strategic_plan_id' => $plan->id,
                        'name' => $this->getPerformanceIndicatorName($department->name, $i),
                        'description' => 'Indikator untuk mengukur kinerja ' . strtolower($department->name),
                        'unit_of_measure' => $this->getRandomUnit(),
                        'target_value' => random_int(80, 100),
                        'current_value' => random_int(60, 95),
                        'measurement_type' => ['output', 'outcome', 'impact'][random_int(0, 2)],
                    ]);
                }
            }

            // Create evaluations for each department
            for ($i = 1; $i <= random_int(1, 3); $i++) {
                Evaluation::create([
                    'regional_department_id' => $department->id,
                    'evaluator_id' => $evaluators->random()->id,
                    'title' => 'Evaluasi Kinerja ' . $department->name . ' Periode ' . now()->year,
                    'description' => 'Evaluasi kinerja tahunan untuk mengukur pencapaian target',
                    'evaluation_date' => now()->subMonths(random_int(1, 6)),
                    'evaluation_type' => ['internal', 'external', 'thematic'][random_int(0, 2)],
                    'score' => random_int(75, 95),
                    'status' => ['completed', 'reviewed'][random_int(0, 1)],
                    'findings' => [
                        'Pencapaian target program sesuai dengan rencana strategis',
                        'Koordinasi antar unit kerja perlu ditingkatkan',
                        'Sistem pelaporan sudah berjalan dengan baik'
                    ],
                    'recommendations' => [
                        'Meningkatkan kapasitas SDM melalui pelatihan',
                        'Optimalisasi penggunaan teknologi informasi',
                        'Perbaikan sistem monitoring dan evaluasi'
                    ],
                ]);
            }
        }
    }

    public function getStrategicPlanTitle(string $departmentName, string $type): string
    {
        $titles = [
            'renstra' => 'Rencana Strategis ' . $departmentName . ' 2024-2029',
            'renja' => 'Rencana Kerja ' . $departmentName . ' Tahun ' . now()->year,
            'action_plan' => 'Rencana Aksi ' . $departmentName . ' Tahun ' . now()->year,
        ];

        return $titles[$type];
    }

    public function getStrategicPlanDescription(string $type): string
    {
        $descriptions = [
            'renstra' => 'Dokumen perencanaan strategis jangka menengah yang memuat visi, misi, tujuan, strategi, dan program kerja dalam periode 5 tahun',
            'renja' => 'Dokumen perencanaan kerja tahunan yang memuat target kinerja, program, dan kegiatan yang akan dilaksanakan',
            'action_plan' => 'Dokumen rencana tindak yang memuat kegiatan-kegiatan spesifik untuk mencapai target kinerja yang telah ditetapkan',
        ];

        return $descriptions[$type];
    }

    public function getPerformanceIndicatorName(string $departmentName, int $number): string
    {
        $indicators = [
            'Dinas Pendidikan' => [
                'Angka Partisipasi Murni (APM) Pendidikan Dasar',
                'Persentase Guru Berkualifikasi S1/D4',
                'Angka Putus Sekolah',
                'Rasio Guru terhadap Siswa'
            ],
            'Dinas Kesehatan' => [
                'Cakupan Imunisasi Dasar Lengkap',
                'Angka Kematian Bayi',
                'Persentase Balita Gizi Buruk',
                'Cakupan Pelayanan Kesehatan Dasar'
            ],
            'Dinas Pekerjaan Umum dan Penataan Ruang' => [
                'Persentase Jalan dalam Kondisi Baik',
                'Jumlah Infrastruktur Publik yang Dibangun',
                'Cakupan Layanan Air Bersih',
                'Persentase Implementasi Tata Ruang'
            ],
            'Badan Perencanaan Pembangunan Daerah' => [
                'Tingkat Akurasi Perencanaan Program',
                'Persentase Capaian Target Pembangunan',
                'Jumlah Inovasi Daerah yang Dikembangkan',
                'Tingkat Partisipasi Masyarakat dalam Perencanaan'
            ],
            'Dinas Sosial' => [
                'Jumlah Penerima Bantuan Sosial',
                'Persentase Keluarga Prasejahtera',
                'Cakupan Program Rehabilitasi Sosial',
                'Tingkat Kepuasan Penerima Layanan Sosial'
            ],
        ];

        $deptIndicators = $indicators[$departmentName] ?? ['Indikator Kinerja ' . $number];
        return $deptIndicators[($number - 1) % count($deptIndicators)];
    }

    public function getRandomUnit(): string
    {
        $units = ['Persen', 'Orang', 'Unit', 'Dokumen', 'Program', 'Per 1000 Penduduk', 'Buah', 'Paket'];
        return $units[random_int(0, count($units) - 1)];
    }
}