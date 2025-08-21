<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\Evaluation
 *
 * @property int $id
 * @property int $regional_department_id
 * @property int $evaluator_id
 * @property string $title
 * @property string|null $description
 * @property \Illuminate\Support\Carbon $evaluation_date
 * @property string $evaluation_type
 * @property float|null $score
 * @property string $status
 * @property array|null $findings
 * @property array|null $recommendations
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @property-read \App\Models\RegionalDepartment $regionalDepartment
 * @property-read \App\Models\User $evaluator
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation query()
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereEvaluationDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereEvaluationType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereEvaluatorId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereFindings($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereRecommendations($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereRegionalDepartmentId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereScore($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereTitle($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Evaluation whereUpdatedAt($value)
 * @method static \Database\Factories\EvaluationFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Evaluation extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'regional_department_id',
        'evaluator_id',
        'title',
        'description',
        'evaluation_date',
        'evaluation_type',
        'score',
        'status',
        'findings',
        'recommendations',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'evaluation_date' => 'date',
        'score' => 'decimal:2',
        'findings' => 'array',
        'recommendations' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the regional department that owns the evaluation.
     */
    public function regionalDepartment(): BelongsTo
    {
        return $this->belongsTo(RegionalDepartment::class);
    }

    /**
     * Get the user who conducted the evaluation.
     */
    public function evaluator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'evaluator_id');
    }
}