import React from 'react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard() {
    const handleQuickAction = (action: string) => {
        // For demo purposes, we'll just show the action
        console.log('Quick action:', action);
    };

    const modules = [
        {
            title: 'Perencanaan Kerja',
            description: 'Kelola Renstra, Renja, dan Perjanjian Kinerja',
            icon: '📋',
            color: 'from-blue-500 to-blue-600',
            items: ['Renstra', 'Renja', 'Rencana Aksi', 'RPJMD', 'RKPD'],
            href: '/planning'
        },
        {
            title: 'Perangkat Daerah',
            description: 'Manajemen organisasi perangkat daerah',
            icon: '🏢',
            color: 'from-green-500 to-green-600',
            items: ['Dinas', 'Badan', 'Kantor', 'Unit Kerja'],
            href: route('departments.index')
        },
        {
            title: 'Pengukuran Kinerja',
            description: 'Input dan visualisasi pencapaian kinerja',
            icon: '📈',
            color: 'from-purple-500 to-purple-600',
            items: ['IKU', 'Cascading', 'Performance Tree', 'Monitoring'],
            href: '/measurement'
        },
        {
            title: 'Pelaporan Kinerja',
            description: 'Laporan berbasis perangkat daerah dan kabupaten',
            icon: '📊',
            color: 'from-orange-500 to-orange-600',
            items: ['Laporan Dinas', 'Laporan Kabupaten', 'Eksport Data'],
            href: '/reporting'
        },
        {
            title: 'Evaluasi Internal',
            description: 'Sistem evaluasi berbasis data dan dokumen',
            icon: '🔍',
            color: 'from-red-500 to-red-600',
            items: ['Evaluasi Internal', 'Evaluasi Eksternal', 'Review'],
            href: '/evaluation'
        },
        {
            title: 'Tematik',
            description: 'Logical Framework dan dashboard capaian',
            icon: '🎯',
            color: 'from-indigo-500 to-indigo-600',
            items: ['Logframe', 'Capaian Kinerja', 'Dashboard Tematik'],
            href: '/thematic'
        }
    ];

    const quickStats = [
        { label: 'Perangkat Daerah Aktif', value: '12', icon: '🏢', color: 'text-blue-600 bg-blue-50' },
        { label: 'Rencana Strategis', value: '36', icon: '📋', color: 'text-green-600 bg-green-50' },
        { label: 'Indikator Kinerja', value: '124', icon: '📊', color: 'text-purple-600 bg-purple-50' },
        { label: 'Evaluasi Completed', value: '28', icon: '✅', color: 'text-orange-600 bg-orange-50' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard E-SAKIP" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">🏛️ Dashboard E-SAKIP</h1>
                    <p className="text-blue-100">
                        Selamat datang di Sistem Akuntabilitas Kinerja Instansi Pemerintah
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="grid md:grid-cols-4 gap-4">
                    {quickStats.map((stat, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex items-center">
                                <div className={`p-3 rounded-lg ${stat.color}`}>
                                    <span className="text-xl">{stat.icon}</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Modules */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {modules.map((module, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex items-center mb-4">
                                    <div className={`p-3 rounded-lg bg-gradient-to-r ${module.color} text-white`}>
                                        <span className="text-2xl">{module.icon}</span>
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                                    </div>
                                </div>
                                
                                <p className="text-gray-600 mb-4">{module.description}</p>
                                
                                <div className="space-y-2 mb-6">
                                    {module.items.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex items-center text-sm text-gray-600">
                                            <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                                            {item}
                                        </div>
                                    ))}
                                </div>

                                {typeof module.href === 'string' ? (
                                    <button
                                        onClick={() => handleQuickAction(module.title)}
                                        className={`w-full px-4 py-2 bg-gradient-to-r ${module.color} text-white rounded-lg font-medium hover:opacity-90 transition-opacity`}
                                    >
                                        Kelola {module.title}
                                    </button>
                                ) : (
                                    <Link
                                        href={module.href}
                                        className={`block w-full px-4 py-2 bg-gradient-to-r ${module.color} text-white rounded-lg font-medium hover:opacity-90 transition-opacity text-center`}
                                    >
                                        Kelola {module.title}
                                    </Link>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Activity */}
                <div className="grid lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">📋 Aktivitas Terbaru</h3>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                    <span className="text-blue-600 text-sm">📋</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Rencana Strategis Dinas Pendidikan diperbarui</p>
                                    <p className="text-xs text-gray-500">2 jam yang lalu</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="text-green-600 text-sm">📊</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Data kinerja Q4 berhasil diinput</p>
                                    <p className="text-xs text-gray-500">5 jam yang lalu</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                                    <span className="text-purple-600 text-sm">🔍</span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Evaluasi Dinas Kesehatan selesai</p>
                                    <p className="text-xs text-gray-500">1 hari yang lalu</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">⚠️ Perlu Perhatian</h3>
                        <div className="space-y-4">
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <p className="text-sm font-medium text-yellow-800">Deadline Pelaporan Mendekati</p>
                                <p className="text-xs text-yellow-700 mt-1">3 perangkat daerah belum submit laporan bulanan</p>
                            </div>
                            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm font-medium text-red-800">Target Kinerja Rendah</p>
                                <p className="text-xs text-red-700 mt-1">5 indikator kinerja dibawah target 70%</p>
                            </div>
                            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-sm font-medium text-blue-800">Evaluasi Terjadwal</p>
                                <p className="text-xs text-blue-700 mt-1">2 evaluasi internal minggu depan</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">🚀 Aksi Cepat</h3>
                    <div className="grid md:grid-cols-4 gap-4">
                        <button
                            onClick={() => handleQuickAction('Input Data Kinerja')}
                            className="p-4 text-center bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                            <div className="text-2xl mb-2">📈</div>
                            <p className="text-sm font-medium text-blue-900">Input Data Kinerja</p>
                        </button>
                        <button
                            onClick={() => handleQuickAction('Buat Laporan')}
                            className="p-4 text-center bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                        >
                            <div className="text-2xl mb-2">📄</div>
                            <p className="text-sm font-medium text-green-900">Buat Laporan</p>
                        </button>
                        <button
                            onClick={() => handleQuickAction('Jadwalkan Evaluasi')}
                            className="p-4 text-center bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                        >
                            <div className="text-2xl mb-2">📅</div>
                            <p className="text-sm font-medium text-purple-900">Jadwalkan Evaluasi</p>
                        </button>
                        <Link
                            href={route('departments.index')}
                            className="p-4 text-center bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors block"
                        >
                            <div className="text-2xl mb-2">🏢</div>
                            <p className="text-sm font-medium text-orange-900">Kelola Perangkat Daerah</p>
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}