<?php

// app/Http/Controllers/DashboardController.php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Prescription;
use App\Http\Traits\ManagesSidebarData;

class DashboardController extends Controller
{
    use ManagesSidebarData; // Make sure this trait is used

    public function index()
    {
        // 🔥 ENSURE THIS LINE IS PRESENT AND CORRECT
        return Inertia::render('dashboard', [
            'navGroups' => $this->getNavGroupsData(), // <--- THIS MUST BE HERE
            'selectedPrescription' => null,
            'selectedPrescriptionId' => null,
        ]);
    }

    public function show(Prescription $prescription)
    {
        $prescription->load('medicineGroups.medicines.medicine');

        $prescriptionData = $prescription->toArray();
        $prescriptionData['medicineGroups'] = $prescriptionData['medicine_groups'];
        unset($prescriptionData['medicine_groups']);

        // 🔥 ENSURE THIS LINE IS PRESENT AND CORRECT
        return Inertia::render('dashboard', [
            'navGroups' => $this->getNavGroupsData(), // <--- AND THIS ONE
            'selectedPrescription' => $prescriptionData,
            'selectedPrescriptionId' => $prescription->id,
        ]);
    }
}