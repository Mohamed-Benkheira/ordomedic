<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('medicine_references', function (Blueprint $table) {
            $table->id();
            $table->string('registration_number')->nullable();
            $table->string('code')->nullable();
            $table->string('substance')->nullable(); // DENOMINATION COMMUNE INTERNATIONALE
            $table->string('brand_name')->nullable(); // NOM DE MARQUE
            $table->string('form')->nullable(); // FORME
            $table->string('dosage')->nullable(); // DOSAGE
            $table->string('packaging')->nullable(); // COND
            $table->string('list')->nullable(); // LISTE
            $table->text('observations')->nullable(); // OBS
            $table->string('lab')->nullable(); // LABORATOIRES
            $table->string('country')->nullable(); // PAYS
            $table->date('date_registration_start')->nullable(); // DATE D'ENREGISTREMENT INITIAL
            $table->date('date_registration_end')->nullable(); // DATE D'ENREGISTREMENT FINAL
            $table->string('type')->nullable(); // TYPE
            $table->string('status_code')->nullable(); // STATUT
            $table->string('stability')->nullable(); // DUREE DE STABILITE
            $table->boolean('is_withdrawn')->default(false);
            $table->boolean('is_non_renewed')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('medicine_references');
    }
};
