<?php
use Illuminate\Support\Facades\Route;

// UI only: these just render pages. No logic yet.
Route::inertia('/', 'Login');
Route::inertia('/forecast', 'Forecast');
Route::inertia('/forecast/unavailable', 'Forecast', ['unavailable' => true]);
Route::inertia('/outlook', 'Monthly');
Route::inertia('/trends', 'Trends');
Route::inertia('/export', 'Export');
Route::inertia('/admin/data', 'Admin/Data');
Route::inertia('/admin/model', 'Admin/Model');