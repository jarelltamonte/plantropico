<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->randomElement([
            'Monstera Deliciosa',
            'Snake Plant',
            'Peace Lily',
            'Aloe Vera',
            'Fiddle Leaf Fig',
            'ZZ Plant',
            'Spider Plant',
        ]).' '.fake()->numberBetween(10, 999);

        return [
            'category_id' => Category::factory(),
            'name' => $name,
            'slug' => Str::slug($name).'-'.Str::random(5),
            'description' => fake()->paragraph(3),
            'price' => fake()->randomFloat(2, 8, 150),
            'stock' => fake()->numberBetween(0, 100),
            'image_path' => null,
            'is_active' => true,
        ];
    }
}
