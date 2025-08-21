<?php

use App\Http\Controllers\ESakipController;
use App\Http\Controllers\RegionalDepartmentController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Welcome page with E-SAKIP info
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

// E-SAKIP Dashboard
Route::get('/e-sakip', [ESakipController::class, 'index'])->name('e-sakip.dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    
    // Regional Departments Management
    Route::resource('departments', RegionalDepartmentController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
