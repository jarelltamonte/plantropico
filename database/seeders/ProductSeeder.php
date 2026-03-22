<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $plants = [
            // Indoor Plants
            ['name' => 'Monstera Deliciosa', 'price' => 39.99, 'stock' => 40, 'category' => 'Indoor Plants', 'description' => 'Large, split leaves. Easy to care for.'],
            ['name' => 'Snake Plant Laurentii', 'price' => 69.00, 'stock' => 50, 'category' => 'Indoor Plants', 'description' => 'Tough, upright leaves. Air purifying.'],
            ['name' => 'ZZ Plant', 'price' => 79.00, 'stock' => 60, 'category' => 'Indoor Plants', 'description' => 'Glossy leaves, drought tolerant.'],
            ['name' => 'Bird of Paradise', 'price' => 69.00, 'stock' => 30, 'category' => 'Indoor Plants', 'description' => 'Tropical, dramatic foliage.'],
            ['name' => 'Fiddle Leaf Fig', 'price' => 69.00, 'stock' => 25, 'category' => 'Indoor Plants', 'description' => 'Large, violin-shaped leaves.'],
            ['name' => 'Peace Lily', 'price' => 69.00, 'stock' => 40, 'category' => 'Indoor Plants', 'description' => 'White blooms, air purifying.'],
            ['name' => 'Pothos Marble Queen', 'price' => 39.00, 'stock' => 55, 'category' => 'Indoor Plants', 'description' => 'Trailing vines, variegated leaves.'],
            ['name' => 'Parlor Palm', 'price' => 39.00, 'stock' => 50, 'category' => 'Indoor Plants', 'description' => 'Compact palm, shade tolerant.'],
            ['name' => 'Spider Plant', 'price' => 29.00, 'stock' => 70, 'category' => 'Indoor Plants', 'description' => 'Easy, produces baby plants.'],
            ['name' => 'Heartleaf Philodendron', 'price' => 39.00, 'stock' => 60, 'category' => 'Indoor Plants', 'description' => 'Trailing, heart-shaped leaves.'],
            // Outdoor Plants
            ['name' => 'Large Majesty Palm', 'price' => 99.00, 'stock' => 20, 'category' => 'Outdoor Plants', 'description' => 'Resort-level greenery.'],
            ['name' => 'Olive Tree', 'price' => 59.00, 'stock' => 15, 'category' => 'Outdoor Plants', 'description' => 'Classic Mediterranean tree.'],
            ['name' => 'Meyer Lemon Bush', 'price' => 109.00, 'stock' => 10, 'category' => 'Outdoor Plants', 'description' => 'Fruit-bearing, fragrant blooms.'],
            ['name' => 'Star Jasmine', 'price' => 65.00, 'stock' => 25, 'category' => 'Outdoor Plants', 'description' => 'Delicate, star-shaped flowers.'],
            ['name' => 'Large Cat Palm', 'price' => 99.00, 'stock' => 18, 'category' => 'Outdoor Plants', 'description' => 'Tall, pet-friendly palm.'],
            ['name' => 'Bougainvillea', 'price' => 89.00, 'stock' => 22, 'category' => 'Outdoor Plants', 'description' => 'Bright, colorful bracts.'],
            ['name' => 'Lavender Bloom', 'price' => 18.99, 'stock' => 50, 'category' => 'Outdoor Plants', 'description' => 'Fragrant purple flowers.'],
            ['name' => 'Rosemary Herb Pot', 'price' => 16.99, 'stock' => 45, 'category' => 'Outdoor Plants', 'description' => 'Aromatic, edible herb.'],
            ['name' => 'Ficus Burgundy Rubber Plant', 'price' => 69.00, 'stock' => 20, 'category' => 'Outdoor Plants', 'description' => 'Dramatic color, fast grower.'],
            ['name' => 'Golden Pothos Totem', 'price' => 129.00, 'stock' => 12, 'category' => 'Outdoor Plants', 'description' => 'Easy-care, climbing plant.'],
            // Succulents
            ['name' => 'Jade Plant', 'price' => 14.99, 'stock' => 75, 'category' => 'Succulents', 'description' => 'Fleshy leaves, easy to propagate.'],
            ['name' => 'Mermaid Tail Cactus', 'price' => 69.00, 'stock' => 20, 'category' => 'Succulents', 'description' => 'Wavy, whimsical cactus.'],
            ['name' => 'Aloe Vera', 'price' => 19.00, 'stock' => 40, 'category' => 'Succulents', 'description' => 'Medicinal, easy care.'],
            ['name' => 'Echeveria', 'price' => 15.00, 'stock' => 50, 'category' => 'Succulents', 'description' => 'Rosette-forming succulent.'],
            ['name' => 'Aglaonema Siam', 'price' => 69.00, 'stock' => 30, 'category' => 'Succulents', 'description' => 'Low-fuss, colorful foliage.'],
            ['name' => 'Black ZZ Plant', 'price' => 79.00, 'stock' => 15, 'category' => 'Succulents', 'description' => 'Rare, dark foliage.'],
            ['name' => 'Pineapple Plant', 'price' => 59.00, 'stock' => 10, 'category' => 'Succulents', 'description' => 'Tiny fruit, tropical look.'],
            ['name' => 'Living Stones', 'price' => 12.00, 'stock' => 60, 'category' => 'Succulents', 'description' => 'Unique, stone-like appearance.'],
            ['name' => 'Hoya Carnosa Tricolor', 'price' => 39.00, 'stock' => 25, 'category' => 'Succulents', 'description' => 'Colorful trailing vines.'],
            ['name' => 'Large Cast Iron Plant', 'price' => 129.00, 'stock' => 8, 'category' => 'Succulents', 'description' => 'Tough, shade tolerant.'],
            // Flowering Plants
            ['name' => 'Large Double Orchid', 'price' => 139.00, 'stock' => 10, 'category' => 'Flowering Plants', 'description' => 'Can bloom for months.'],
            ['name' => 'Lemon Lime Prayer Plant', 'price' => 69.00, 'stock' => 20, 'category' => 'Flowering Plants', 'description' => 'Bright foliage, pet-friendly.'],
            ['name' => 'Red Prayer Plant', 'price' => 69.00, 'stock' => 15, 'category' => 'Flowering Plants', 'description' => 'Vibrant foliage for cozy spaces.'],
            ['name' => 'Waxed Amaryllis Bulb', 'price' => 49.00, 'stock' => 30, 'category' => 'Flowering Plants', 'description' => 'Set somewhere sunny and let the magic happen.'],
            ['name' => 'Calathea Rattlesnake', 'price' => 39.00, 'stock' => 20, 'category' => 'Flowering Plants', 'description' => 'Striking patterned leaves.'],
            ['name' => 'Dracaena Marginata Braided', 'price' => 169.00, 'stock' => 5, 'category' => 'Flowering Plants', 'description' => 'Big plant energy.'],
            ['name' => 'Large Dracaena Lemon Lime', 'price' => 169.00, 'stock' => 7, 'category' => 'Flowering Plants', 'description' => 'Bold stripes, bright mood.'],
            ['name' => 'Large Dracaena Compacta Cane', 'price' => 169.00, 'stock' => 6, 'category' => 'Flowering Plants', 'description' => 'Compact, lush foliage.'],
            ['name' => 'Large Dracaena Warneckii', 'price' => 169.00, 'stock' => 6, 'category' => 'Flowering Plants', 'description' => 'Leafy layers for tired corners.'],
            ['name' => 'Pothos Marble Queen', 'price' => 39.00, 'stock' => 55, 'category' => 'Flowering Plants', 'description' => 'Trailing, variegated leaves.'],
            // Tools & Consumables
            ['name' => 'All Purpose Fertilizer', 'price' => 12.00, 'stock' => 100, 'category' => 'Tools & Consumables', 'description' => 'Balanced NPK for all plants.'],
            ['name' => 'Organic Compost', 'price' => 15.00, 'stock' => 80, 'category' => 'Tools & Consumables', 'description' => 'Natural soil amendment.'],
            ['name' => 'Potting Mix', 'price' => 18.00, 'stock' => 90, 'category' => 'Tools & Consumables', 'description' => 'Ideal for indoor/outdoor plants.'],
            ['name' => 'Coco Peat', 'price' => 10.00, 'stock' => 70, 'category' => 'Tools & Consumables', 'description' => 'Water-retentive growing medium.'],
            ['name' => 'Neem Oil Spray', 'price' => 22.00, 'stock' => 60, 'category' => 'Tools & Consumables', 'description' => 'Natural pest control.'],
            ['name' => 'Pruning Shears', 'price' => 35.00, 'stock' => 40, 'category' => 'Tools & Consumables', 'description' => 'Sharp blades for clean cuts.'],
            ['name' => 'Watering Can', 'price' => 28.00, 'stock' => 50, 'category' => 'Tools & Consumables', 'description' => 'Ergonomic, easy pour.'],
            ['name' => 'Plant Stakes', 'price' => 8.00, 'stock' => 120, 'category' => 'Tools & Consumables', 'description' => 'Support for growing plants.'],
            ['name' => 'Rooting Hormone', 'price' => 20.00, 'stock' => 30, 'category' => 'Tools & Consumables', 'description' => 'Promotes root growth.'],
            ['name' => 'Plant Food Sticks', 'price' => 14.00, 'stock' => 60, 'category' => 'Tools & Consumables', 'description' => 'Slow-release nutrients.'],
            ['name' => 'Garden Gloves', 'price' => 16.00, 'stock' => 70, 'category' => 'Tools & Consumables', 'description' => 'Protect hands while gardening.'],
            ['name' => 'Spray Bottle', 'price' => 9.00, 'stock' => 80, 'category' => 'Tools & Consumables', 'description' => 'Mist leaves and flowers.'],
            ['name' => 'Plant Labels', 'price' => 6.00, 'stock' => 100, 'category' => 'Tools & Consumables', 'description' => 'Mark plant names and dates.'],
            ['name' => 'Garden Trowel', 'price' => 18.00, 'stock' => 40, 'category' => 'Tools & Consumables', 'description' => 'Dig and transplant easily.'],
            ['name' => 'Soil pH Meter', 'price' => 45.00, 'stock' => 20, 'category' => 'Tools & Consumables', 'description' => 'Check soil acidity.'],
            ['name' => 'Plant Mister', 'price' => 12.00, 'stock' => 50, 'category' => 'Tools & Consumables', 'description' => 'Keep humidity up.'],
            ['name' => 'Plant Support Clips', 'price' => 7.00, 'stock' => 90, 'category' => 'Tools & Consumables', 'description' => 'Secure stems and vines.'],
            ['name' => 'Garden Fork', 'price' => 22.00, 'stock' => 30, 'category' => 'Tools & Consumables', 'description' => 'Loosen soil and aerate.'],
            ['name' => 'Plant Care Kit', 'price' => 55.00, 'stock' => 15, 'category' => 'Tools & Consumables', 'description' => 'Includes tools and care items.'],
            ['name' => 'Seed Starter Tray', 'price' => 11.00, 'stock' => 60, 'category' => 'Tools & Consumables', 'description' => 'Start seeds efficiently.'],
        ];

        foreach ($plants as $productData) {
            $category = Category::query()->where('name', $productData['category'])->first();
            if (! $category) {
                continue;
            }
            $images = [
                // Plants
                'Monstera Deliciosa' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Monstera-Deliciosa_Medium_Isabella_Lavender_Gallery-4.jpg?v=1770151836',
                'Snake Plant Laurentii' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Large-Snake-Laurentii_Large-Agnes-Cement-Grey-planter-with-stand-Light-Bamboo_Variant.jpg?v=1770231646',
                'ZZ Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-ZZ_New_Isabella__Medium_Isabella_White_Variant.jpg?v=1767120815',
                'Bird of Paradise' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/The_Sill_Shoot_5_053_1.jpg?v=1772824166',
                'Fiddle Leaf Fig' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Massive-Fiddle-Leaf-Fig-Tree_Lifestyle_c9cfa9b4-dd85-4981-af72-726eae7005ed.jpg?v=1769020179',
                'Peace Lily' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Peace-Lily_Medium_Isabella_Lavender_Variant.jpg?v=1771608329',
                'Pothos Marble Queen' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Pothos-Marble-Queen_Medium_Isabella_Sage_Variant.jpg?v=1769190857',
                'Parlor Palm' => 'https://cdn.shopify.com/s/files/1/0150/6262/products/the-sill_parlor-palm_grant_cream_gallery_all_all_02.jpg?v=1772226935',
                'Spider Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Spider-Plant_Medium_Isabella_Sage_Variant.jpg?v=1769190857',
                'Heartleaf Philodendron' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/091420_CG_TheSill1869.jpg?v=1770150960',
                'Large Majesty Palm' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Extra-Large_Majesty-Palm_Extra-Large_Mexia_Cement-Grey_Lifestyle_2.jpg?v=1772473185',
                'Olive Tree' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/Olivetree-Isabella_Dusty-Rose_Variant.png?v=1771285388',
                'Meyer Lemon Bush' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/MeyerLemonKitchen_TheSill.png?v=1772479807',
                'Star Jasmine' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Large-Star-Jasmine_Gallery.jpg?v=1772046826',
                'Large Cat Palm' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Large-Cat-Palm_Large-Agnes-Black_Variant.jpg?v=1765494535',
                'Bougainvillea' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Bougainvillea_Gallery.jpg?v=1772046826',
                'Lavender Bloom' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Lavender_Gallery.jpg?v=1772046826',
                'Rosemary Herb Pot' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Rosemary_Gallery.jpg?v=1772046826',
                'Ficus Burgundy Rubber Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/1-BurgundyRubberTree_FicusElastica_TheSill.png?v=1769726431',
                'Golden Pothos Totem' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/The_Sill_Large_Golden_Pothos_Totem_Large_Pallas_Cream_Plants_Stand_Dark_Variant.jpg?v=1770230472',
                'Jade Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Jade-Plant_Gallery.jpg?v=1772046826',
                'Mermaid Tail Cactus' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Mermaid-Cactus-Purple_Medium_Isabella_Lavender_Variant.jpg?v=1768592578',
                'Aloe Vera' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Aloe-Vera_Gallery.jpg?v=1772046826',
                'Echeveria' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Echeveria_Gallery.jpg?v=1772046826',
                'Aglaonema Siam' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Aglaonema-Siam_Gallery1.png?v=1759301094',
                'Black ZZ Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/BlackZZ_Large_Studio2.png?v=1764614923',
                'Pineapple Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_pineapple-plant_small_marianne_white_variant.jpg?v=1762476886',
                'Living Stones' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Living-Stones_Gallery.jpg?v=1772046826',
                'Hoya Carnosa Tricolor' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Small-Hoya-Carnosa-Tricolor_Gallery_2.jpg?v=1773342673',
                'Large Cast Iron Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Large-Cast-Iron_Large_Mexia_Black_Variant.jpg?v=1767902361',
                'Large Double Orchid' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the_sill_large-double-orchid-gold-eucalyptus.png?v=1773511606',
                'Lemon Lime Prayer Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Lemon-Lime_Medium_Isabella_Top-Half-Dusty_Variant.jpg?v=1764019721',
                'Red Prayer Plant' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Maranta-Red_Medium_Isabella_Bubblegum_Variant.jpg?v=1771607974',
                'Waxed Amaryllis Bulb' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Cherry-Blossom-Bulb_Small_Rose-Petal-Bulb_Variant-1.jpg?v=1773164426',
                'Calathea Rattlesnake' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Medium-Calathea-Rattlesnake_Medium_Isabella_Sage_Gallery-5.jpg?v=1768414842',
                'Dracaena Marginata Braided' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Extra-Large-Dracaena-Marginata-Braid_Gallery-2.jpg?v=1764613957',
                'Large Dracaena Lemon Lime' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Large-Dracaena-Lemon-Lime_Large_Isabella_Dusty_Rose_Variant.jpg?v=1765335637',
                'Large Dracaena Compacta Cane' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Large-Dracaena-Compacta_Large_Isabella_Top-Half-Dusty_Variant.jpg?v=1762734528',
                'Large Dracaena Warneckii' => 'https://cdn.shopify.com/s/files/1/0150/6262/files/the-sill_Dracaena-Warneckii_Large_Mexia_Black_Variant.jpg?v=1766779499',
                // Tools & Consumables (generic images)
                'All Purpose Fertilizer' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
                'Organic Compost' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
                'Potting Mix' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
                'Coco Peat' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
                'Neem Oil Spray' => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
                'Pruning Shears' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Watering Can' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Plant Stakes' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Rooting Hormone' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
                'Plant Food Sticks' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
                'Garden Gloves' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Spray Bottle' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Plant Labels' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
                'Garden Trowel' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Soil pH Meter' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Plant Mister' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Plant Support Clips' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Garden Fork' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Plant Care Kit' => 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
                'Seed Starter Tray' => 'https://images.unsplash.com/photo-1464983953574-0892a7167e67?auto=format&fit=crop&w=400&q=80',
            ];
            $image = $images[$productData['name']] ?? null;
            Product::query()->updateOrCreate(
                ['name' => $productData['name']],
                [
                    'category_id' => $category->id,
                    'slug' => Str::slug($productData['name']),
                    'description' => $productData['description'],
                    'price' => $productData['price'],
                    'stock' => $productData['stock'],
                    'image_path' => $image,
                    'is_active' => true,
                ]
            );
        }
    }
}
