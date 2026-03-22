<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Stripe\Exception\SignatureVerificationException;
use Stripe\PaymentIntent;
use Stripe\Stripe;
use Stripe\Webhook;
use UnexpectedValueException;

class PaymentController extends Controller
{
    public function createIntent(Order $order): JsonResponse
    {
        if (! auth()->user()?->isAdmin() && $order->user_id !== auth()->id()) {
            abort(403);
        }

        Stripe::setApiKey((string) config('services.stripe.secret'));

        $intent = PaymentIntent::create([
            'amount' => (int) round(((float) $order->total_amount) * 100),
            'currency' => 'php',
            'metadata' => [
                'order_id' => (string) $order->id,
                'user_id' => (string) $order->user_id,
            ],
        ]);

        $order->update([
            'stripe_payment_intent_id' => $intent->id,
            'payment_status' => 'pending',
        ]);

        return response()->json([
            'client_secret' => $intent->client_secret,
            'payment_intent_id' => $intent->id,
        ]);
    }

    public function webhook(Request $request): JsonResponse
    {
        $payload = $request->getContent();
        $signature = (string) $request->header('Stripe-Signature');
        $secret = (string) config('services.stripe.webhook_secret');

        try {
            $event = Webhook::constructEvent($payload, $signature, $secret);
        } catch (UnexpectedValueException|SignatureVerificationException $exception) {
            return response()->json(['message' => 'Invalid webhook payload.'], 400);
        }

        $intentId = $event->data->object->id ?? null;

        if (! $intentId) {
            return response()->json(['message' => 'Ignored.']);
        }

        $order = Order::query()->where('stripe_payment_intent_id', $intentId)->first();

        if (! $order) {
            return response()->json(['message' => 'Order not found.']);
        }

        if ($event->type === 'payment_intent.succeeded') {
            $order->update([
                'status' => 'paid',
                'payment_status' => 'paid',
            ]);
        }

        if ($event->type === 'payment_intent.payment_failed') {
            $order->update([
                'payment_status' => 'failed',
                'status' => 'pending',
            ]);
        }

        return response()->json(['received' => true]);
    }
}
