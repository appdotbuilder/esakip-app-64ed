<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\RegionalDepartment
 *
 * @property int $id
 * @property string $name
 * @property string $code
 * @property string|null $head_of_department
 * @property string|null $description
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\StrategicPlan> $strategicPlans
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\Evaluation> $evaluations
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment query()
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereCode($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereHeadOfDepartment($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|RegionalDepartment active()
 * @method static \Database\Factories\RegionalDepartmentFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class RegionalDepartment extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'code',
        'head_of_department',
        'description',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the strategic plans for the department.
     */
    public function strategicPlans(): HasMany
    {
        return $this->hasMany(StrategicPlan::class);
    }

    /**
     * Get the evaluations for the department.
     */
    public function evaluations(): HasMany
    {
        return $this->hasMany(Evaluation::class);
    }

    /**
     * Scope a query to only include active departments.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}