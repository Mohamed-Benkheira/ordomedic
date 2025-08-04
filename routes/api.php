<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SearchController; // Make sure to import your controller


Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();

});
Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard/search', [SearchController::class, 'search']); // This will be accessible at /api/search
});
