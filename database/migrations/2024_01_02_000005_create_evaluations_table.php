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
        Schema::create('evaluations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('regional_department_id')->constrained()->onDelete('cascade');
            $table->foreignId('evaluator_id')->constrained('users');
            $table->string('title')->comment('Evaluation title');
            $table->text('description')->nullable()->comment('Evaluation description');
            $table->date('evaluation_date')->comment('Date of evaluation');
            $table->enum('evaluation_type', ['internal', 'external', 'thematic'])->comment('Type of evaluation');
            $table->decimal('score', 5, 2)->nullable()->comment('Evaluation score');
            $table->enum('status', ['planning', 'ongoing', 'completed', 'reviewed'])->default('planning');
            $table->json('findings')->nullable()->comment('Evaluation findings');
            $table->json('recommendations')->nullable()->comment('Evaluation recommendations');
            $table->timestamps();
            
            $table->index('regional_department_id');
            $table->index('evaluator_id');
            $table->index('evaluation_date');
            $table->index('evaluation_type');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('evaluations');
    }
};