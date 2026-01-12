<?php

use App\Http\Controllers\PennantDemoController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PennantDemoController::class, 'index'])->name('home');
Route::post('/toggle-feature', [PennantDemoController::class, 'toggleFeature'])->name('toggle-feature');
