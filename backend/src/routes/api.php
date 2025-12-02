<?php
// backend/src/routes/api.php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuctionController;

// Define API routes
Route::get('/auctions', [AuctionController::class, 'index']);
Route::get('/auctions/{id}', [AuctionController::class, 'show']);
Route::post('/auctions', [AuctionController::class, 'store']);
Route::put('/auctions/{id}', [AuctionController::class, 'update']);
Route::delete('/auctions/{id}', [AuctionController::class, 'destroy']);
?>