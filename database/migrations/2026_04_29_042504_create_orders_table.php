<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();

            // Tipo de orden
            $table->string('order_type')->nullable(); // aerial / blueprint

            // Tipo de reporte
            $table->string('report_type')->nullable(); // premium / rapid

            // Datos técnicos
            $table->string('roof_size')->nullable();
            $table->string('roof_pitch')->nullable();
            $table->string('delivery_speed')->nullable();
            $table->string('output_format')->nullable();

            // Dirección
            $table->string('address')->nullable();

            // Cliente (por ahora aquí mismo)
            $table->string('name')->nullable();
            $table->string('email')->nullable();

            // Notas
            $table->text('notes')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
