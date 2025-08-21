import React from 'react';
import { Head, Link } from '@inertiajs/react';

interface StrategicPlan {
    id: number;
    title: string;
    type: string;
    status: string;
    start_date: string;
    end_date: string;
    regional_department: {
        name: string;
        code: string;
    };
}

interface Evaluation {
    id: number;
    title: string;
    evaluation_type: string;
    evaluation_date: string;
    score: number;
    status: string;
    regional_department: {
        name: string;
        code: string;
    };
    evaluator: {
        name: string;
    };
}

interface Props {
    stats: {
        departments: number;
        strategic_plans: number;
        performance_indicators: number;
        evaluations: number;
    };
    recentPlans: StrategicPlan[];
    recentEvaluations: Evaluation[];
    avgPerformance: number;
    [key: string]: unknown;
}

export default function ESakipDashboard({ stats, recentPlans, recentEvaluations, avgPerformance }: Props) {
    const formatPlanType = (type: string) => {
        const types = {
            renstra: 'Renstra',
            renja: 'Renja',
            action_plan: 'Rencana Aksi',
            rpjmd: 'RPJMD',
            rkpd: 'RKPD'
        };
        return types[type as keyof typeof types] || type;
    };

    const formatEvaluationType = (type: string) => {
        const types = {
            internal: 'Internal',
            external: 'Eksternal',
            thematic: 'Tematik'
        };
        return types[type as keyof typeof types] || type;
    };

    return (
        <>
            <Head title="E-SAKIP Dashboard" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                {/* Header */}
                <div className="bg-white shadow-lg border-b border-blue-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">📊</span>
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">E-SAKIP</h1>
                                    <p className="text-sm text-gray-600">Sistem Akuntabilitas Kinerja Instansi Pemerintah</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                                <Link
                                    href={route('login')}
                                    className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 font-medium transition-all transform hover:scale-105"
                                >
                                    Daftar
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Welcome Section */}
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            🏛️ Selamat Datang di E-SAKIP
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                            Platform digital terintegrasi untuk perencanaan, pelaporan, dan evaluasi kinerja instansi pemerintah daerah
                        </p>
                        
                        {/* Key Features */}
                        <div className="grid md:grid-cols-3 gap-6 mb-12">
                            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
                                <div className="text-4xl mb-4">📋</div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Perencanaan Kerja</h3>
                                <p className="text-gray-600">Kelola Renstra, Renja, dan Perjanjian Kinerja secara digital</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-green-100">
                                <div className="text-4xl mb-4">📈</div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Pengukuran Kinerja</h3>
                                <p className="text-gray-600">Pantau dan visualisasi pencapaian kinerja real-time</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-purple-100">
                                <div className="text-4xl mb-4">🔍</div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Evaluasi Internal</h3>
                                <p className="text-gray-600">Sistem evaluasi berbasis data dan dokumen</p>
                            </div>
                        </div>
                    </div>

                    {/* Statistics Dashboard */}
                    <div className="grid md:grid-cols-4 gap-6 mb-12">
                        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Perangkat Daerah</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.departments}</p>
                                </div>
                                <div className="text-3xl">🏢</div>
                            </div>
                        </div>
                        
                        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Rencana Strategis</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.strategic_plans}</p>
                                </div>
                                <div className="text-3xl">📋</div>
                            </div>
                        </div>
                        
                        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Indikator Kinerja</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.performance_indicators}</p>
                                </div>
                                <div className="text-3xl">📊</div>
                            </div>
                        </div>
                        
                        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Evaluasi Selesai</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.evaluations}</p>
                                </div>
                                <div className="text-3xl">✅</div>
                            </div>
                        </div>
                    </div>

                    {/* Performance Overview */}
                    <div className="bg-white p-8 rounded-xl shadow-lg mb-12 border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">📈 Capaian Kinerja Rata-rata</h3>
                        <div className="flex items-center">
                            <div className="flex-1">
                                <div className="bg-gray-200 rounded-full h-4">
                                    <div 
                                        className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-1000"
                                        style={{ width: `${Math.min(avgPerformance, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="ml-4 text-2xl font-bold text-green-600">
                                {avgPerformance.toFixed(1)}%
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Recent Strategic Plans */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">📋 Rencana Strategis Terbaru</h3>
                            <div className="space-y-4">
                                {recentPlans.map((plan) => (
                                    <div key={plan.id} className="border-l-4 border-blue-500 pl-4 py-2">
                                        <h4 className="font-medium text-gray-900">{plan.title}</h4>
                                        <p className="text-sm text-gray-600">
                                            {plan.regional_department.name} • {formatPlanType(plan.type)}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(plan.start_date).toLocaleDateString('id-ID')} - {new Date(plan.end_date).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                ))}
                                {recentPlans.length === 0 && (
                                    <p className="text-gray-500 text-center py-4">Belum ada rencana strategis</p>
                                )}
                            </div>
                        </div>

                        {/* Recent Evaluations */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">🔍 Evaluasi Terbaru</h3>
                            <div className="space-y-4">
                                {recentEvaluations.map((evaluation) => (
                                    <div key={evaluation.id} className="border-l-4 border-green-500 pl-4 py-2">
                                        <h4 className="font-medium text-gray-900">{evaluation.title}</h4>
                                        <p className="text-sm text-gray-600">
                                            {evaluation.regional_department.name} • {formatEvaluationType(evaluation.evaluation_type)}
                                        </p>
                                        <div className="flex justify-between items-center">
                                            <p className="text-xs text-gray-500">
                                                {new Date(evaluation.evaluation_date).toLocaleDateString('id-ID')}
                                            </p>
                                            {evaluation.score && (
                                                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                                                    Score: {evaluation.score}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {recentEvaluations.length === 0 && (
                                    <p className="text-gray-500 text-center py-4">Belum ada evaluasi</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-12">
                        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-8 text-white">
                            <h3 className="text-2xl font-bold mb-4">🚀 Mulai Gunakan E-SAKIP Sekarang</h3>
                            <p className="text-lg mb-6 opacity-90">
                                Bergabunglah dengan instansi pemerintah lainnya dalam meningkatkan akuntabilitas kinerja
                            </p>
                            <div className="space-x-4">
                                <Link
                                    href={route('register')}
                                    className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                                >
                                    Daftar Sekarang
                                </Link>
                                <Link
                                    href={route('login')}
                                    className="inline-block px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                                >
                                    Masuk
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}