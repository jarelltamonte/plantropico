<?php

namespace Database\Seeders;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = User::query()->where('role', 'customer')->take(5)->get();
        $products = Product::query()->take(20)->get();

        if ($users->isEmpty() || $products->isEmpty()) {
            return;
        }

        foreach ($users as $user) {
            $orders = Order::factory()->count(2)->create([
                'user_id' => $user->id,
                'status' => 'paid',
                'payment_status' => 'paid',
            ]);

            foreach ($orders as $order) {
                $lineItems = $products->random(rand(1, 4));
                $total = 0;

                foreach ($lineItems as $product) {
                    $quantity = rand(1, 3);
                    $unitPrice = (float) $product->price;
                    $lineTotal = $unitPrice * $quantity;

                    OrderItem::factory()->create([
                        'order_id' => $order->id,
                        'product_id' => $product->id,
                        'quantity' => $quantity,
                        'unit_price' => $unitPrice,
                        'line_total' => $lineTotal,
                    ]);

                    $total += $lineTotal;
                }

                $order->update(['total_amount' => $total]);
            }
        }
    }
}
