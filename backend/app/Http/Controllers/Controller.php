<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

abstract class Controller
{
    protected function ownCategoryRules(Request $request): array
    {
        return [
            'nullable',
            'integer',
            Rule::exists('categories', 'id')->where('user_id', $request->user()->id),
        ];
    }
}
