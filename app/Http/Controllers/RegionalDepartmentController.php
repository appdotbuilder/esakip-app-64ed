<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreRegionalDepartmentRequest;
use App\Http\Requests\UpdateRegionalDepartmentRequest;
use App\Models\RegionalDepartment;
use Inertia\Inertia;

class RegionalDepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $departments = RegionalDepartment::with(['strategicPlans', 'evaluations'])
            ->latest()
            ->paginate(10);
        
        return Inertia::render('departments/index', [
            'departments' => $departments
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('departments/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRegionalDepartmentRequest $request)
    {
        $department = RegionalDepartment::create($request->validated());

        return redirect()->route('departments.show', $department)
            ->with('success', 'Perangkat Daerah berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(RegionalDepartment $department)
    {
        $department->load(['strategicPlans.performanceIndicators', 'evaluations']);
        
        return Inertia::render('departments/show', [
            'department' => $department
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(RegionalDepartment $department)
    {
        return Inertia::render('departments/edit', [
            'department' => $department
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateRegionalDepartmentRequest $request, RegionalDepartment $department)
    {
        $department->update($request->validated());

        return redirect()->route('departments.show', $department)
            ->with('success', 'Perangkat Daerah berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(RegionalDepartment $department)
    {
        $department->delete();

        return redirect()->route('departments.index')
            ->with('success', 'Perangkat Daerah berhasil dihapus.');
    }
}