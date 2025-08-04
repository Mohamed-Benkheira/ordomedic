<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('prescription_medicine', function (Blueprint $table) {
            $table->id();

            $table->foreignId('prescription_id')->constrained()->cascadeOnDelete();
            $table->foreignId('group_id')->nullable()->constrained('prescription_medicine_groups')->nullOnDelete();

            $table->foreignId('medicine_id')->nullable()->constrained('medicines')->nullOnDelete();

            // Duplicated & editable fields
            $table->string('name')->nullable(); // brand name
            $table->string('substance')->nullable(); // active substance
            $table->string('form')->nullable();
            $table->string('route')->nullable();
            $table->text('dosage')->nullable();
            $table->text('packaging')->nullable();
            $table->string('frequency')->nullable();
            $table->string('duration')->nullable();
            $table->string('quantity')->nullable();
            $table->text('more_info')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prescription_medicine');
    }
};
