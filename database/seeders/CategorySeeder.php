<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Indoor Plants', 'description' => 'Perfect plants for homes and offices.'],
            ['name' => 'Outdoor Plants', 'description' => 'Hardy plants for gardens and patios.'],
            ['name' => 'Succulents', 'description' => 'Low-maintenance plants with unique forms.'],
            ['name' => 'Flowering Plants', 'description' => 'Colorful blooms for every season.'],
            ['name' => 'Tools & Consumables', 'description' => 'Fertilizers, gardening tools, and plant care products.'],
        ];

        foreach ($categories as $category) {
            Category::query()->updateOrCreate(['name' => $category['name']], $category);
        }
    }
}
