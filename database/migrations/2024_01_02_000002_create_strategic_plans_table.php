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
        Schema::create('strategic_plans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('regional_department_id')->constrained()->onDelete('cascade');
            $table->string('title')->comment('Strategic plan title');
            $table->text('description')->nullable()->comment('Strategic plan description');
            $table->enum('type', ['renstra', 'renja', 'action_plan', 'rpjmd', 'rkpd'])->comment('Plan type');
            $table->date('start_date')->comment('Plan start date');
            $table->date('end_date')->comment('Plan end date');
            $table->enum('status', ['draft', 'approved', 'active', 'completed'])->default('draft');
            $table->timestamps();
            
            $table->index(['regional_department_id', 'type']);
            $table->index('status');
            $table->index(['start_date', 'end_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('strategic_plans');
    }
};