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
        Schema::create('performance_indicators', function (Blueprint $table) {
            $table->id();
            $table->foreignId('strategic_plan_id')->constrained()->onDelete('cascade');
            $table->string('name')->comment('Indicator name');
            $table->text('description')->nullable()->comment('Indicator description');
            $table->string('unit_of_measure')->comment('Unit of measurement');
            $table->decimal('target_value', 15, 2)->comment('Target value');
            $table->decimal('current_value', 15, 2)->default(0)->comment('Current achievement value');
            $table->enum('measurement_type', ['output', 'outcome', 'impact'])->comment('Type of measurement');
            $table->json('cascading_data')->nullable()->comment('Cascading information');
            $table->timestamps();
            
            $table->index('strategic_plan_id');
            $table->index('measurement_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('performance_indicators');
    }
};