<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [

        'order_type',
        'report_type',
        'roof_size',
        'roof_pitch',
        'delivery_speed',

        'output_format',
        'output_formats',
        'coordinates',
        'address',

        'name',
        'email',

        'project_notes',

        'gutter',
        'soffit_fascia',

        'structures',
        'files',
        'selected_products',
    ];

    protected $casts = [

        'gutter' => 'boolean',

        'soffit_fascia' => 'boolean',

        'structures' => 'array',

        'output_formats' => 'array',

        'files' => 'array',
        'selected_products' => 'array',
    ];
}
