<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\RegionalDepartment;
use App\Models\StrategicPlan;
use App\Models\PerformanceIndicator;
use App\Models\Evaluation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ESakipController extends Controller
{
    /**
     * Display the main E-SAKIP dashboard.
     */
    public function index()
    {
        $stats = [
            'departments' => RegionalDepartment::active()->count(),
            'strategic_plans' => StrategicPlan::where('status', 'active')->count(),
            'performance_indicators' => PerformanceIndicator::count(),
            'evaluations' => Evaluation::where('status', 'completed')->count(),
        ];

        $recentPlans = StrategicPlan::with('regionalDepartment')
            ->where('status', 'active')
            ->latest()
            ->take(5)
            ->get();

        $recentEvaluations = Evaluation::with(['regionalDepartment', 'evaluator'])
            ->latest()
            ->take(5)
            ->get();

        $performanceOverview = PerformanceIndicator::with('strategicPlan.regionalDepartment')
            ->selectRaw('AVG(current_value / target_value * 100) as avg_achievement')
            ->first();

        return Inertia::render('e-sakip-dashboard', [
            'stats' => $stats,
            'recentPlans' => $recentPlans,
            'recentEvaluations' => $recentEvaluations,
            'avgPerformance' => $performanceOverview->avg_achievement ?? 0,
        ]);
    }
}