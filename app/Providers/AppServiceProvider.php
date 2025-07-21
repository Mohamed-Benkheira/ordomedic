<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use App\Models\Prescription;
use Inertia\Inertia;
use Illuminate\Http\Request; // Import Request

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }
    public function boot()
    {
        Inertia::share([
            'auth' => fn() => [
                'user' => Auth::user(),
            ],
        ]);
    }

    /**
     * Bootstrap any application services.
     */
    // public function boot(): void
    // {
    //     // Share the Vite assets with Inertia
    //     Inertia::share([
    //         'vite' => Vite::useBuildDirectory('build')->asset('js/app.js'),
    //     ]);

    //     // Share the sidebar navigation groups with Inertia
    //     // This data will now be sent with EVERY Inertia response by default,
    //     // which is what you want for a consistently present sidebar.
    //     Inertia::share('navGroups', function () {
    //         // Check if navGroups is specifically requested as a partial reload.
    //         // This is crucial if you later use `only` on a different prop.
    //         // However, for a globally shared prop, this is usually less critical
    //         // unless the data is truly huge.
    //         // For a sidebar, you almost always want this data.
    //         return Prescription::select('id', 'illness', 'category')
    //             ->get()
    //             ->groupBy('category')
    //             ->map(function ($items, $category) {
    //                 return [
    //                     'title' => $category,
    //                     'items' => $items->map(fn($item) => [
    //                         'title' => $item->illness,
    //                         'href' => "/dashboard/prescription/{$item->id}",
    //                     ]),
    //                 ];
    //             })->values();
    //     });
    // }
}