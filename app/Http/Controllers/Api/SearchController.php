<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Prescription;
// use App\Models\PrescriptionMedicine; // <-- REMOVE THIS LINE
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        $query = $request->input('query');

        if (empty($query)) {
            return response()->json([]);
        }

        // 1. Search for Prescriptions directly (This remains)
        $prescriptions = Prescription::search($query)
            ->get()
            ->map(function ($prescription) {
                return [
                    'id' => (string) $prescription->id,
                    'type' => 'Prescription',
                    'title' => $prescription->illness,
                    'description' => $prescription->category,
                    'link' => "/dashboard/prescription/{$prescription->id}",
                    // No prescription_title needed for Prescriptions themselves
                ];
            });


        $results = $prescriptions->values(); // Just return the prescription results

        return response()->json($results);
    }
}