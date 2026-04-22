<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        return response()->json(Category::all());
    }

    public function products($slug)
    {
        $category = Category::where('slug', $slug)->firstOrFail();
        return response()->json($category->products);
    }
}
