<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Assign sequential product_number to existing products
        $products = DB::table('products')->orderBy('id')->get();
        $number = 1;
        foreach ($products as $product) {
            DB::table('products')->where('id', $product->id)->update(['product_number' => $number]);
            $number++;
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Optionally reset product_number to null
        DB::table('products')->update(['product_number' => null]);
    }
};
