<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Cart\StoreCartItemRequest;
use App\Http\Requests\Cart\UpdateCartItemRequest;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class CartController extends Controller
{
    public function index(): JsonResponse
    {
        $items = CartItem::query()
            ->with('product.category')
            ->where('user_id', auth()->id())
            ->latest()
            ->get();

        $total = $items->sum(fn (CartItem $item) => $item->quantity * (float) $item->product->price);

        return response()->json([
            'items' => $items,
            'total' => number_format($total, 2, '.', ''),
        ]);
    }

    public function store(StoreCartItemRequest $request): JsonResponse
    {
        $product = Product::query()->findOrFail($request->integer('product_id'));

        if (! $product->is_active) {
            return response()->json(['message' => 'Product is not available.'], 422);
        }

        if ($product->stock < $request->integer('quantity')) {
            return response()->json(['message' => 'Insufficient stock.'], 422);
        }

        $item = CartItem::query()->firstOrNew([
            'user_id' => auth()->id(),
            'product_id' => $product->id,
        ]);

        $item->quantity = $item->exists
            ? $item->quantity + $request->integer('quantity')
            : $request->integer('quantity');

        if ($item->quantity > $product->stock) {
            return response()->json(['message' => 'Requested quantity exceeds stock.'], 422);
        }

        $item->save();

        return response()->json($item->load('product.category'), 201);
    }

    public function update(UpdateCartItemRequest $request, CartItem $cartItem): JsonResponse
    {
        if ($cartItem->user_id !== auth()->id()) {
            abort(403);
        }

        $availableStock = $cartItem->product()->value('stock');

        if ($request->integer('quantity') > $availableStock) {
            return response()->json(['message' => 'Requested quantity exceeds stock.'], 422);
        }

        $cartItem->update($request->validated());

        return response()->json($cartItem->fresh()->load('product.category'));
    }

    public function destroy(CartItem $cartItem): JsonResponse
    {
        if ($cartItem->user_id !== auth()->id()) {
            abort(403);
        }

        $cartItem->delete();

        return response()->json(status: 204);
    }
}
