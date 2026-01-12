<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Laravel\Pennant\Feature;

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
        Feature::define('nouveau-design', function ($user) {
            return false; 
        });

        Feature::define('fonctionnalite-beta', function ($user) {
            return false; 
        });

        Feature::define('mode-sombre', function ($user) {
            return false; 
        });

        Feature::define('bouton-premium', function ($user) {
            return false; 
        });
    }
}
