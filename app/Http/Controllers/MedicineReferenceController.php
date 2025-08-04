<?php

namespace App\Http\Controllers;

use App\Models\MedicineReference;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MedicineReferenceController extends Controller
{
    public function index()
    {
        $medicines = MedicineReference::latest()->paginate(25);

        return Inertia::render('MedicineReferences/Index', [
            'medicines' => $medicines
        ]);
    }

    public function show(MedicineReference $medicine)
    {
        return Inertia::render('MedicineReferences/Show', [
            'medicine' => $medicine
        ]);
    }
}
