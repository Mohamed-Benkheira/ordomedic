<?php

namespace App\Http\Traits; // Create this directory if it doesn't exist

use App\Models\Prescription;

trait ManagesSidebarData
{
    /**
     * Fetches and formats data for the sidebar navigation.
     *
     * @return \Illuminate\Support\Collection
     */
    protected function getNavGroupsData()
    {
        return Prescription::select('id', 'illness', 'category')
            ->get()
            ->groupBy('category')
            ->map(function ($items, $category) {
                return [
                    'title' => $category,
                    'items' => $items->map(fn($item) => [
                        'title' => $item->illness,
                        'href' => "/dashboard/prescription/{$item->id}",
                    ]),
                ];
            })->values();
    }
}