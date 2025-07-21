<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Prescription; // Import your models
use App\Models\Medicine;     // Import your models
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB; // For raw DB query if needed for counts, but Scout often handles it

class SearchController extends Controller
{
    /**
     * Handle the global search query.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function index(Request $request)
    {
        $query = $request->input('query'); // Get the search query from the request
        $limit = $request->input('limit', 10); // Number of results to return (default 10)

        if (!$query) {
            return response()->json([]); // Return empty if no query
        }

        // --- Search Prescriptions ---
        // You can customize the search options for MeiliSearch here if needed
        // For example, to set searchable attributes, sort, filters etc.
        // For now, we'll use a basic search.
        $prescriptions = Prescription::search($query)
            ->take($limit) // Limit the results
            ->get(); // Execute the search

        // --- Search Medicines ---
        $medicines = Medicine::search($query)
            ->take($limit) // Limit the results
            ->get(); // Execute the search


        // Format the results for the frontend
        // It's good practice to ensure consistent structure for different result types
        $formattedResults = [];

        foreach ($prescriptions as $prescription) {
            $formattedResults[] = [
                'id' => $prescription->id,
                'type' => 'Prescription', // Type identifier for frontend
                'title' => $prescription->illness, // Main display text
                'description' => $prescription->category . (isset($prescription->user_name) ? ' - User: ' . $prescription->user_name : ''), // Secondary info
                'link' => '/prescriptions/' . $prescription->id, // Frontend link
            ];
        }

        foreach ($medicines as $medicine) {
            $formattedResults[] = [
                'id' => $medicine->id,
                'type' => 'Medicine', // Type identifier for frontend
                'title' => $medicine->name, // Main display text
                'description' => 'Medicine name', // Simple description
                'link' => '/medicines/' . $medicine->id, // Frontend link (adjust if your medicine detail page differs)
            ];
        }

        // You might want to combine and sort these results if they become too many
        // For autosuggest, a simple combined list is usually fine.
        // For a full search results page, you'd probably paginate results and display them separately.

        return response()->json($formattedResults);
    }

    // You could add a separate method here for a full search results page
    // public function showFullResults(Request $request) { ... }
}