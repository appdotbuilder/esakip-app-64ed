<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\PerformanceMeasurement
 *
 * @property int $id
 * @property int $performance_indicator_id
 * @property float $achievement_value
 * @property float $percentage
 * @property \Illuminate\Support\Carbon $measurement_date
 * @property string $period_type
 * @property string|null $notes
 * @property array|null $supporting_documents
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \App\Models\PerformanceIndicator $performanceIndicator
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement query()
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereAchievementValue($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereMeasurementDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement wherePercentage($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement wherePeriodType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement wherePerformanceIndicatorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereSupportingDocuments($value)
 * @method static \Illuminate\Database\Eloquent\Builder|PerformanceMeasurement whereUpdatedAt($value)

 * 
 * @mixin \Eloquent
 */
class PerformanceMeasurement extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'performance_indicator_id',
        'achievement_value',
        'percentage',
        'measurement_date',
        'period_type',
        'notes',
        'supporting_documents',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'achievement_value' => 'decimal:2',
        'percentage' => 'decimal:2',
        'measurement_date' => 'date',
        'supporting_documents' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the performance indicator that owns the measurement.
     */
    public function performanceIndicator(): BelongsTo
    {
        return $this->belongsTo(PerformanceIndicator::class);
    }
}