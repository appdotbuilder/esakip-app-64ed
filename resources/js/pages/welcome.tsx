import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="E-SAKIP - Sistem Akuntabilitas Kinerja Instansi Pemerintah">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-green-50">
                {/* Header */}
                <header className="bg-white shadow-lg border-b border-blue-100">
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
                            
                            <nav className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-block rounded-lg border border-blue-200 px-6 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('login')}
                                            className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
                                        >
                                            Masuk
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 font-medium transition-all transform hover:scale-105 shadow-lg"
                                        >
                                            Daftar Sekarang
                                        </Link>
                                    </>
                                )}
                            </nav>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
                    <div className="max-w-6xl mx-auto text-center">
                        {/* Hero Section */}
                        <div className="mb-16">
                            <h2 className="text-5xl font-bold text-gray-900 mb-6">
                                🏛️ E-SAKIP
                            </h2>
                            <h3 className="text-3xl font-semibold text-gray-700 mb-4">
                                Elektronik Sistem Akuntabilitas Kinerja Instansi Pemerintah
                            </h3>
                            <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
                                Platform digital terintegrasi untuk memfasilitasi perencanaan, pelaporan, dan evaluasi kinerja 
                                instansi pemerintah daerah secara digital dan akuntabel
                            </p>
                            
                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg text-lg"
                                    >
                                        Masuk ke Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all transform hover:scale-105 shadow-lg text-lg"
                                        >
                                            🚀 Mulai Gunakan E-SAKIP
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all text-lg"
                                        >
                                            Sudah Punya Akun? Masuk
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Key Features Grid */}
                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-blue-100 hover:border-blue-200">
                                <div className="text-5xl mb-6">📋</div>
                                <h4 className="text-xl font-bold text-gray-900 mb-4">Perencanaan Kerja Digital</h4>
                                <ul className="text-gray-600 text-left space-y-2">
                                    <li>• <strong>Renstra</strong> - Rencana Strategis</li>
                                    <li>• <strong>Renja</strong> - Rencana Kerja</li>
                                    <li>• <strong>RPJMD</strong> - Rencana Pembangunan Jangka Menengah</li>
                                    <li>• <strong>Perjanjian Kinerja</strong> dan Cascading IKU</li>
                                </ul>
                            </div>
                            
                            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-green-100 hover:border-green-200">
                                <div className="text-5xl mb-6">📈</div>
                                <h4 className="text-xl font-bold text-gray-900 mb-4">Pengukuran & Pelaporan</h4>
                                <ul className="text-gray-600 text-left space-y-2">
                                    <li>• Input data kinerja real-time</li>
                                    <li>• Visualisasi pencapaian target</li>
                                    <li>• Laporan berbasis perangkat daerah</li>
                                    <li>• Dashboard kinerja terintegrasi</li>
                                </ul>
                            </div>
                            
                            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all border border-purple-100 hover:border-purple-200">
                                <div className="text-5xl mb-6">🔍</div>
                                <h4 className="text-xl font-bold text-gray-900 mb-4">Evaluasi & Monitoring</h4>
                                <ul className="text-gray-600 text-left space-y-2">
                                    <li>• Evaluasi internal berbasis data</li>
                                    <li>• Logical Framework (Logframe)</li>
                                    <li>• Audit trail & aktivitas log</li>
                                    <li>• Export laporan (Excel/PDF)</li>
                                </ul>
                            </div>
                        </div>

                        {/* Target Users */}
                        <div className="bg-white rounded-xl shadow-lg p-8 mb-16 border border-gray-100">
                            <h4 className="text-2xl font-bold text-gray-900 mb-6">👥 Untuk Siapa E-SAKIP?</h4>
                            <div className="grid md:grid-cols-5 gap-6">
                                <div className="text-center">
                                    <div className="text-3xl mb-3">👨‍💼</div>
                                    <h5 className="font-semibold text-gray-900">System Admin</h5>
                                    <p className="text-sm text-gray-600">Pengelola sistem</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl mb-3">🏢</div>
                                    <h5 className="font-semibold text-gray-900">Pejabat Daerah</h5>
                                    <p className="text-sm text-gray-600">Staff perangkat daerah</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl mb-3">🔍</div>
                                    <h5 className="font-semibold text-gray-900">Evaluator</h5>
                                    <p className="text-sm text-gray-600">Tim inspeksi</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl mb-3">👷</div>
                                    <h5 className="font-semibold text-gray-900">Staff Lapangan</h5>
                                    <p className="text-sm text-gray-600">Pelaksana program</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl mb-3">👥</div>
                                    <h5 className="font-semibold text-gray-900">Masyarakat</h5>
                                    <p className="text-sm text-gray-600">Akses transparan</p>
                                </div>
                            </div>
                        </div>

                        {/* Benefits Section */}
                        <div className="mb-16">
                            <h4 className="text-2xl font-bold text-gray-900 mb-8">✨ Keunggulan E-SAKIP</h4>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
                                    <h5 className="font-bold text-blue-900 mb-3">🚀 Efisiensi Tinggi</h5>
                                    <p className="text-blue-800">Digitalisasi proses perencanaan hingga evaluasi dalam satu platform terintegrasi</p>
                                </div>
                                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
                                    <h5 className="font-bold text-green-900 mb-3">📊 Transparansi</h5>
                                    <p className="text-green-800">Data kinerja yang dapat diakses secara real-time untuk akuntabilitas publik</p>
                                </div>
                                <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
                                    <h5 className="font-bold text-purple-900 mb-3">🔒 Keamanan Data</h5>
                                    <p className="text-purple-800">Sistem keamanan berlapis dengan audit trail lengkap</p>
                                </div>
                                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200">
                                    <h5 className="font-bold text-orange-900 mb-3">📱 Multi Platform</h5>
                                    <p className="text-orange-800">Dapat diakses dari berbagai perangkat dengan antarmuka responsif</p>
                                </div>
                            </div>
                        </div>

                        {/* Final CTA */}
                        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-10 text-white">
                            <h4 className="text-3xl font-bold mb-4">Siap Meningkatkan Akuntabilitas Kinerja?</h4>
                            <p className="text-lg mb-8 opacity-90">
                                Bergabunglah dengan instansi pemerintah lainnya yang telah merasakan manfaat E-SAKIP
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="inline-block px-10 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-colors text-lg shadow-lg"
                                    >
                                        Akses Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="inline-block px-10 py-4 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-colors text-lg shadow-lg"
                                        >
                                            Daftar Gratis
                                        </Link>
                                        <Link
                                            href={route('login')}
                                            className="inline-block px-10 py-4 border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors text-lg"
                                        >
                                            Login
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-white border-t border-gray-200 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <p className="text-gray-600">
                            E-SAKIP © 2024 - Sistem Akuntabilitas Kinerja Instansi Pemerintah Digital
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                            Dikembangkan untuk mendukung tata kelola pemerintahan yang baik dan akuntabel
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}