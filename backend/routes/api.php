<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
// use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
// use App\Http\Controllers\ServiceController;
// use App\Http\Controllers\TestimonialController;
// use App\Http\Controllers\InquiryController;


// // Categories API
// Route::apiResource('categories', CategoryController::class);

// // Products API
Route::apiResource('products', ProductController::class);

// // Services API
// Route::apiResource('services', ServiceController::class);


// Route::apiResource('testimonials', TestimonialController::class);

// Route::apiResource('inquiries', InquiryController::class);

Route::get('/test', function () {
    return response()->json([
        'message' => 'API is working!'
    ]);
});