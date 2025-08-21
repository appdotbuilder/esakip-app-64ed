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
        Schema::create('performance_measurements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('performance_indicator_id')->constrained()->onDelete('cascade');
            $table->decimal('achievement_value', 15, 2)->comment('Achievement value');
            $table->decimal('percentage', 5, 2)->comment('Achievement percentage');
            $table->date('measurement_date')->comment('Date of measurement');
            $table->enum('period_type', ['monthly', 'quarterly', 'semester', 'annual'])->comment('Measurement period');
            $table->text('notes')->nullable()->comment('Measurement notes');
            $table->json('supporting_documents')->nullable()->comment('Supporting documents');
            $table->timestamps();
            
            $table->index('performance_indicator_id');
            $table->index('measurement_date');
            $table->index('period_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('performance_measurements');
    }
};