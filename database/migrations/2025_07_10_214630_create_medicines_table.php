<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('medicines', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable(); // NOM DE MARQUE
            $table->string('substance')->nullable(); // DENOMINATION COMMUNE INTERNATIONALE
            $table->string('form')->nullable(); // FORME
            $table->text('dosage')->nullable(); // DOSAGE
            $table->text('packaging')->nullable(); // COND
            $table->string('authorization_status')->nullable(); // TYPE
            $table->string('marketing_status')->nullable(); // STATUT
            $table->string('manufacturer')->nullable(); // LABORATOIRE
            $table->string('country_of_origin')->nullable(); // PAYS
            $table->string('stability_duration')->nullable(); // DUREE DE STABILITE
            $table->boolean('is_user_created')->default(false);
            $table->unsignedBigInteger('created_by')->nullable(); // Optional FK to user
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::table('medicines', function (Blueprint $table) {
            $table->dropColumn([
                'name',
                'substance',
                'form',
                'route',
                'dosage',
                'packaging',
                'marketing_status',
                'authorization_status',
                'authorization_date',
                'manufacturer',
                'country_of_origin',
                'is_user_created',
                'created_by',
                'is_verified'
            ]);
        });
    }
};
