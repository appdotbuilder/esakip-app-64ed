<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\StrategicPlan
 *
 * @property int $id
 * @property int $regional_department_id
 * @property string $title
 * @property string|null $description
 * @property string $type
 * @property \Illuminate\Support\Carbon $start_date
 * @property \Illuminate\Support\Carbon $end_date
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \App\Models\RegionalDepartment $regionalDepartment
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\PerformanceIndicator> $performanceIndicators
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan query()
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereEndDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereRegionalDepartmentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereStartDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereTitle($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|StrategicPlan whereUpdatedAt($value)
 * @method static \Database\Factories\StrategicPlanFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class StrategicPlan extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'regional_department_id',
        'title',
        'description',
        'type',
        'start_date',
        'end_date',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the regional department that owns the strategic plan.
     */
    public function regionalDepartment(): BelongsTo
    {
        return $this->belongsTo(RegionalDepartment::class);
    }

    /**
     * Get the performance indicators for the strategic plan.
     */
    public function performanceIndicators(): HasMany
    {
        return $this->hasMany(PerformanceIndicator::class);
    }
}