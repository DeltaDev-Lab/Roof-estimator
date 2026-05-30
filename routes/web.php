<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use App\Http\Controllers\OrderController;

Route::inertia('/', 'Welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'Dashboard')->name('dashboard');
});

require __DIR__ . '/settings.php';

Route::post('/orders', [OrderController::class, 'store']);

/* form */
Route::get('/orders/create', function () {
    return inertia('CreateOrder');
});

/* orders */
Route::get('/orders', [OrderController::class, 'index']);
