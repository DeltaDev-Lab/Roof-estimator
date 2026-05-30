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
        Schema::table('orders', function (Blueprint $table) {

            $table->boolean('gutter')->default(false);

            $table->boolean('soffit_fascia')->default(false);

            $table->json('structures')->nullable();

            $table->json('output_formats')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {

            $table->dropColumn([
                'gutter',
                'soffit_fascia',
                'structures',
                'output_formats',
            ]);
        });
    }
};
