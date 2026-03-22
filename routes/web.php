<?php

use Illuminate\Support\Facades\Route;

Route::redirect('/', '/store')->name('home');

Route::view('/store/{any?}', 'store')->where('any', '.*')->name('store');

// Add dashboard route for tests and app
Route::middleware(['auth'])->group(function () {
	// Route for dashboard removed to prevent access
});
