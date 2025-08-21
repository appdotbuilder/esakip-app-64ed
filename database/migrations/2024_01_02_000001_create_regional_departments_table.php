<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('regional_departments', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Department name');
            $table->string('code')->unique()->comment('Department code');
            $table->string('head_of_department')->nullable()->comment('Head of department name');
            $table->text('description')->nullable()->comment('Department description');
            $table->enum('status', ['active', 'inactive'])->default('active');
            $table->timestamps();
            
            $table->index('code');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('regional_departments');
    }
};