import React from 'react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

interface RegionalDepartment {
    id: number;
    name: string;
    code: string;
    head_of_department: string | null;
    description: string | null;
    status: 'active' | 'inactive';
    created_at: string;
    updated_at: string;
    strategic_plans: Array<{
        id: number;
        title: string;
        type: string;
        status: string;
    }>;
    evaluations: Array<{
        id: number;
        title: string;
        status: string;
        score: number | null;
    }>;
}

interface PaginatedData {
    data: RegionalDepartment[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Props {
    departments: PaginatedData;
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Perangkat Daerah',
        href: '/departments',
    },
];

export default function DepartmentsIndex({ departments }: Props) {
    const getStatusBadge = (status: string) => {
        return status === 'active' 
            ? <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Aktif</span>
            : <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">Tidak Aktif</span>;
    };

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

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Perangkat Daerah" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">🏢 Perangkat Daerah</h1>
                        <p className="text-gray-600 mt-1">Kelola organisasi perangkat daerah dan informasi terkait</p>
                    </div>
                    <Link
                        href={route('departments.create')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                    >
                        + Tambah Perangkat Daerah
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <span className="text-blue-600">🏢</span>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600">Total Perangkat Daerah</p>
                                <p className="text-xl font-bold text-gray-900">{departments.total}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <span className="text-green-600">✅</span>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600">Status Aktif</p>
                                <p className="text-xl font-bold text-gray-900">
                                    {departments.data.filter(dept => dept.status === 'active').length}
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <span className="text-purple-600">📋</span>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600">Total Rencana Strategis</p>
                                <p className="text-xl font-bold text-gray-900">
                                    {departments.data.reduce((sum, dept) => sum + dept.strategic_plans.length, 0)}
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <div className="flex items-center">
                            <div className="p-2 bg-orange-100 rounded-lg">
                                <span className="text-orange-600">🔍</span>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-600">Total Evaluasi</p>
                                <p className="text-xl font-bold text-gray-900">
                                    {departments.data.reduce((sum, dept) => sum + dept.evaluations.length, 0)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Departments List */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Daftar Perangkat Daerah</h2>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Perangkat Daerah
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Kepala Dinas
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Rencana Strategis
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Evaluasi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {departments.data.map((department) => (
                                    <tr key={department.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">
                                                    {department.name}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {department.code}
                                                </div>
                                                {department.description && (
                                                    <div className="text-xs text-gray-400 mt-1 max-w-xs truncate">
                                                        {department.description}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                {department.head_of_department || '-'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                {department.strategic_plans.slice(0, 3).map((plan, index) => (
                                                    <div key={index} className="flex items-center space-x-2">
                                                        <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                                                        <span className="text-xs text-gray-600 truncate max-w-xs">
                                                            {formatPlanType(plan.type)} - {plan.status}
                                                        </span>
                                                    </div>
                                                ))}
                                                {department.strategic_plans.length > 3 && (
                                                    <div className="text-xs text-gray-400">
                                                        +{department.strategic_plans.length - 3} lainnya
                                                    </div>
                                                )}
                                                {department.strategic_plans.length === 0 && (
                                                    <span className="text-xs text-gray-400">Belum ada rencana</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                {department.evaluations.slice(0, 2).map((evaluation, index) => (
                                                    <div key={index} className="flex items-center space-x-2">
                                                        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                                                        <span className="text-xs text-gray-600">
                                                            {evaluation.status}
                                                            {evaluation.score && (
                                                                <span className="ml-1 text-green-600 font-medium">
                                                                    ({evaluation.score})
                                                                </span>
                                                            )}
                                                        </span>
                                                    </div>
                                                ))}
                                                {department.evaluations.length > 2 && (
                                                    <div className="text-xs text-gray-400">
                                                        +{department.evaluations.length - 2} lainnya
                                                    </div>
                                                )}
                                                {department.evaluations.length === 0 && (
                                                    <span className="text-xs text-gray-400">Belum ada evaluasi</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(department.status)}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                <Link
                                                    href={route('departments.show', department.id)}
                                                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                                >
                                                    Detail
                                                </Link>
                                                <span className="text-gray-300">|</span>
                                                <Link
                                                    href={route('departments.edit', department.id)}
                                                    className="text-green-600 hover:text-green-800 text-sm font-medium"
                                                >
                                                    Edit
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {departments.data.length === 0 && (
                        <div className="p-12 text-center">
                            <div className="text-6xl mb-4">🏢</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada perangkat daerah</h3>
                            <p className="text-gray-600 mb-4">Mulai dengan menambahkan perangkat daerah pertama</p>
                            <Link
                                href={route('departments.create')}
                                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                            >
                                Tambah Perangkat Daerah
                            </Link>
                        </div>
                    )}

                    {/* Pagination */}
                    {departments.last_page > 1 && (
                        <div className="p-6 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-700">
                                    Menampilkan {departments.data.length} dari {departments.total} perangkat daerah
                                </div>
                                <div className="flex items-center space-x-2">
                                    {departments.links.map((link, index) => (
                                        <div key={index}>
                                            {link.url ? (
                                                <Link
                                                    href={link.url}
                                                    className={`px-3 py-2 text-sm font-medium rounded-md ${
                                                        link.active 
                                                            ? 'bg-blue-600 text-white' 
                                                            : 'text-gray-700 hover:bg-gray-100'
                                                    }`}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            ) : (
                                                <span
                                                    className="px-3 py-2 text-sm font-medium text-gray-400 rounded-md"
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}