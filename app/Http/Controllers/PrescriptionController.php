<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\Prescription;


class PrescriptionController extends Controller
{
    public function index()
    {
        $groups = Prescription::all()
            ->groupBy('category')
            ->map(function ($items, $category) {
                return [
                    'title' => $category,
                    'items' => $items->map(fn($item) => [
                        'title' => $item->name,
                        'href' => "/prescriptions/{$item->id}",
                    ])->values(),
                ];
            })->values(); // <== important to turn into array instead of assoc

        return Inertia::render('Dashboard', [
            'navGroups' => $groups,
        ]);
    }
}
