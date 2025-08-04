<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Medicine;
use Illuminate\Support\Facades\Storage;

class ImportMedicines extends Command
{
    protected $signature = 'import:medicines';
    protected $description = 'Import medicine data from CSV files';

    public function handle(): int
    {
        $files = [
            'registered_medicines.csv' => 'registered',
            'renewed_medicines.csv' => 'non_renewed',
            'withdrawn_medicines.csv' => 'withdrawn',
        ];

        foreach ($files as $filename => $source) {
            $path = storage_path("app/public/data/{$filename}");

            if (!file_exists($path)) {
                $this->warn("⛔ File not found: $path");
                continue;
            }

            $this->info("📦 Importing {$filename}...");

            $handle = fopen($path, 'r');
            $headers = fgetcsv($handle, 1000, "\t");

            $count = 0;

            while (($row = fgetcsv($handle, 1000, "\t")) !== false) {
                $data = array_combine($headers, $row);
                if (!$data)
                    continue;

                Medicine::create([
                    'registration_number' => $data['N°ENREGISTREMENT'] ?? null,
                    'code' => $data['CODE'] ?? null,
                    'dci' => $data['DENOMINATION COMMUNE INTERNATIONALE'] ?? null,
                    'brand_name' => $data['NOM DE MARQUE'] ?? null,
                    'form' => $data['FORME'] ?? null,
                    'dosage' => $data['DOSAGE'] ?? null,
                    'conditionnement' => $data['COND'] ?? null,
                    'list' => $data['LISTE'] ?? null,
                    'p1' => $data['P1'] ?? null,
                    'p2' => $data['P2'] ?? null,
                    'observation' => $data['OBS'] ?? null,
                    'holder' => $data["LABORATOIRES DETENTEUR DE LA DECISION D'ENREGISTREMENT"] ?? null,
                    'holder_country' => $data["PAYS DU LABORATOIRE DETENTEUR DE LA DECISION D'ENREGISTREMENT"] ?? null,
                    'initial_registration_date' => $this->parseDate($data["DATE D'ENREGISTREMENT INITIAL"] ?? null),
                    'final_registration_date' => $this->parseDate($data["DATE D'ENREGISTREMENT  FINAL"] ?? null),
                    'type' => $data['TYPE'] ?? null,
                    'status' => $data['STATUT'] ?? null,
                    'stability_duration' => $data['DUREE DE STABILITE'] ?? null,
                    'source' => $source,
                ]);

                $count++;
            }

            fclose($handle);
            $this->info("✅ Imported {$count} records from {$filename}");
        }

        return Command::SUCCESS;
    }

    protected function parseDate(?string $date): ?string
    {
        if (!$date)
            return null;
        $parsed = \DateTime::createFromFormat('n/j/Y', str_replace(['/', ' '], ['-', ''], $date))
            ?: date_create($date);
        return $parsed ? $parsed->format('Y-m-d') : null;
    }
}
