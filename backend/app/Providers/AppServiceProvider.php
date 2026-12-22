<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        RateLimiter::for('guest', fn (Request $request) => Limit::perHour(10)
            ->by($request->header('Fly-Client-IP') ?? $request->ip())
            ->response(fn () => response()->json([
                'message' => 'ゲストの作成回数が上限に達しました。時間をおいてお試しください。',
            ], 429)));
    }
}
