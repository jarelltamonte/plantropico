<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Order\CheckoutRequest;
use App\Http\Requests\Order\UpdateOrderStatusRequest;
use App\Models\CartItem;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    public function index(): JsonResponse
    {
        $query = Order::query()->with(['items.product', 'user'])->latest();

        if (! auth()->user()?->isAdmin()) {
            $query->where('user_id', auth()->id());
        }

        return response()->json($query->paginate((int) request('per_page', 10)));
    }

    public function checkout(CheckoutRequest $request): JsonResponse
    {
        $order = DB::transaction(function () use ($request) {
            $cartItems = CartItem::query()
                ->with('product')
                ->where('user_id', auth()->id())
                ->lockForUpdate()
                ->get();

            if ($cartItems->isEmpty()) {
                abort(422, 'Cart is empty.');
            }

            foreach ($cartItems as $item) {
                if ($item->quantity > $item->product->stock) {
                    abort(422, "Insufficient stock for {$item->product->name}.");
                }
            }

            $order = Order::create([
                ...$request->validated(),
                'user_id' => auth()->id(),
                'status' => 'pending',
                'payment_status' => 'pending',
                'total_amount' => 0,
            ]);

            $total = 0;

            foreach ($cartItems as $item) {
                $unitPrice = (float) $item->product->price;
                $lineTotal = $unitPrice * $item->quantity;

                $order->items()->create([
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $unitPrice,
                    'line_total' => $lineTotal,
                ]);

                $item->product->decrement('stock', $item->quantity);

                $total += $lineTotal;
            }

            $order->update(['total_amount' => $total]);

            CartItem::query()->where('user_id', auth()->id())->delete();

            return $order->fresh(['items.product', 'user']);
        });

        return response()->json($order, 201);
    }

    public function show(Order $order): JsonResponse
    {
        if (! auth()->user()?->isAdmin() && $order->user_id !== auth()->id()) {
            abort(403);
        }

        return response()->json($order->load(['items.product', 'user']));
    }

    public function updateStatus(UpdateOrderStatusRequest $request, Order $order): JsonResponse
    {
        $order->update($request->validated());
        return response()->json($order->fresh(['items.product', 'user']));
    }

    // User-initiated cancelation
    public function cancel(Order $order): JsonResponse
    {
        // Only allow cancel if user owns order and status is pending/processing
        $user = auth()->user();
        if (!$user) {
            abort(401);
        }
        if (!$user->isAdmin() && $order->user_id !== $user->id) {
            abort(403);
        }
        if (!in_array($order->status, ['pending', 'processing']) || $order->payment_status === 'paid') {
            return response()->json(['error' => 'Order cannot be cancelled.'], 422);
        }

        $order->status = 'cancelled';
        $order->save();

        // Optionally restore stock
        foreach ($order->items as $item) {
            $item->product->increment('stock', $item->quantity);
        }

        return response()->json($order->fresh(['items.product', 'user']));
    }
    /**
     * Remove the specified order from storage.
     */
    public function destroy(Order $order): JsonResponse
    {
        $user = auth()->user();
        if (!$user) {
            abort(401);
        }
        if (!$user->isAdmin() && $order->user_id !== $user->id) {
            abort(403);
        }
        // Optionally, only allow delete if order is cancelled or pending
        // if (!in_array($order->status, ['cancelled', 'pending'])) {
        //     return response()->json(['error' => 'Order cannot be deleted.'], 422);
        // }

        // Delete the order (order_items will be deleted via cascade)
        $order->delete();
        return response()->json(['success' => true]);
    }
    // ...existing code...
}
