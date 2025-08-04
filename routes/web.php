<?php

use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PrescriptionController;
use App\Http\Controllers\SocialAuthController;
use App\Http\Controllers\MedicineReferenceController;


Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    Route::get('/dashboard/prescription/{prescription}', [DashboardController::class, 'show'])->name('prescription.show');



    Route::get('/medicine-intelligence', function () {
        return Inertia::render('medicine-intelligence');
    })->name('medicine.intelligence');

});

// social authentication
Route::get('/auth/{provider}', [SocialAuthController::class, 'redirect']);
Route::get('/auth/{provider}/callback', [SocialAuthController::class, 'callback']);



require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
