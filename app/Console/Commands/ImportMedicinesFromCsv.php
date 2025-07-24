<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Medicine;

class ImportMedicinesFromCsv extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'import:ImportMedicinesFromCsv';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $path = storage_path('app/algerian-medicine-2020.csv');

        if (!file_exists($path)) {
            $this->error('CSV file not found at: ' . $path);
            return 1;
        }

        $file = fopen($path, 'r');

        // Normalize header
        $headers = fgetcsv($file, 0, ',');
        $headers = array_map('trim', $headers);

        $imported = 0;
        while (($row = fgetcsv($file, 0, ',')) !== false) {
            if (count($row) !== count($headers)) {
                $this->warn("Skipping row due to column mismatch.");
                continue;
            }

            $data = array_combine($headers, $row);

            // Fix trimmed keys
            $medicine = Medicine::create([
                'name' => $data['NOM DE MARQUE'] ?? null,
                'substance' => $data['DENOMINATION COMMUNE INTERNATIONALE'] ?? null,
                'form' => $data['FORME'] ?? null,
                'dosage' => $data['DOSAGE'] ?? null,
                'packaging' => $data['COND'] ?? null,
                'authorization_status' => $data['TYPE'] ?? null,
                'marketing_status' => $data['STATUT'] ?? null,
                'manufacturer' => $data["LABORATOIRES DETENTEUR DE LA DECISION D'ENREGISTREMENT"] ?? null,
                'country_of_origin' => $data["PAYS DU LABORATOIRE DETENTEUR DE LA DECISION D'ENREGISTREMENT"] ?? null,
                'stability_duration' => $data['DUREE DE STABILITE'] ?? null,
                'is_user_created' => false,
                'created_by' => null,
            ]);

            $imported++;
        }

        fclose($file);
        $this->info("✅ Imported {$imported} medicines successfully.");
        return 0;
    }
}
