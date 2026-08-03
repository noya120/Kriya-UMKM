<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\KategoriController;
use App\Http\Controllers\Api\PesananController;
use App\Http\Controllers\Api\ProdukController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes - E-Commerce Produk Kerajinan Tangan
|--------------------------------------------------------------------------
*/

// ==== AUTH (publik) ====
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ==== Butuh login (semua role): index & show ====
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Read-only, memakai apiResource (hanya index & show)
    Route::apiResource('kategoris', KategoriController::class)->only(['index', 'show']);
    Route::apiResource('produks', ProdukController::class)->only(['index', 'show']);

    // Pesanan: pembeli & admin bisa index/store/show/destroy (dibatasi lagi di controller)
    Route::apiResource('pesanans', PesananController::class)->only(['index', 'store', 'show', 'destroy']);
});

// ==== Butuh login DAN role admin: store, update, destroy ====
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    // CRUD data master, memakai apiResource (hanya store, update, destroy)
    Route::apiResource('kategoris', KategoriController::class)->only(['store', 'update', 'destroy']);
    Route::apiResource('produks', ProdukController::class)->only(['store', 'update', 'destroy']);

    // Update status pesanan: khusus admin
    Route::apiResource('pesanans', PesananController::class)->only(['update']);
});
