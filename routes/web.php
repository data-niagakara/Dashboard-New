<?php

use App\Http\Controllers\Api\AdvertiserDashboardController;
use App\Http\Controllers\Api\CsCrmController;
use App\Http\Controllers\Api\DashboardDataController;
use App\Http\Controllers\Api\MarketplaceController;
use App\Http\Controllers\Api\OperationsReportController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/dashboard');

Route::middleware('guest')->group(function (): void {
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [AuthenticatedSessionController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('login.store');
});

Route::middleware('auth')->group(function (): void {
    Route::get('/dashboard', fn () => view('dashboard'))->name('dashboard');
    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::get('/api/v1/operations/{page}', [OperationsReportController::class, 'transactions'])
        ->where('page', 'weekly|products|returns|customers');

    Route::get('/api/v1/marketplaces/admin', [MarketplaceController::class, 'admin'])->middleware('throttle:60,1');

    Route::prefix('api/v1/marketplaces/{channel}')->where(['channel' => 'shopee|tiktok', 'kind' => 'budget|admin'])->middleware('throttle:120,1')->group(function (): void {
        Route::get('/report', [MarketplaceController::class, 'report']);
        Route::post('/{kind}', [MarketplaceController::class, 'save']);
        Route::put('/{kind}/{id}', [MarketplaceController::class, 'save'])->whereNumber('id');
        Route::delete('/{kind}/{id}', [MarketplaceController::class, 'destroy'])->whereNumber('id');
    });

    Route::prefix('api/v1/cs-crm')->middleware('throttle:60,1')->group(function (): void {
        Route::get('/dashboard', [CsCrmController::class, 'dashboard']);
        Route::put('/closing-target', [CsCrmController::class, 'target']);
        Route::post('/reports', [CsCrmController::class, 'save']);
        Route::put('/reports/{id}', [CsCrmController::class, 'save'])->whereNumber('id');
        Route::delete('/reports/{id}', [CsCrmController::class, 'destroy'])->whereNumber('id');
    });

    Route::get('/api/v1/dashboard/data', DashboardDataController::class)
        ->middleware('throttle:60,1')
        ->name('api.v1.dashboard.data');
    Route::put('/api/v1/dashboard/monthly-target', [DashboardDataController::class, 'storeMonthlyTarget'])
        ->middleware('throttle:30,1')
        ->name('api.v1.dashboard.monthly-target');
    Route::get('/api/v1/advertiser/dashboard', AdvertiserDashboardController::class)
        ->middleware('throttle:60,1')
        ->name('api.v1.advertiser.dashboard');
    Route::post('/api/v1/advertiser/budgets', [AdvertiserDashboardController::class, 'storeBudget'])
        ->middleware('throttle:30,1')
        ->name('api.v1.advertiser.budgets.store');
    Route::put('/api/v1/advertiser/budgets/{id}', [AdvertiserDashboardController::class, 'updateBudget'])
        ->whereNumber('id')
        ->middleware('throttle:30,1')
        ->name('api.v1.advertiser.budgets.update');
    Route::delete('/api/v1/advertiser/budgets/{id}', [AdvertiserDashboardController::class, 'destroyBudget'])
        ->whereNumber('id')
        ->middleware('throttle:30,1')
        ->name('api.v1.advertiser.budgets.destroy');
});
