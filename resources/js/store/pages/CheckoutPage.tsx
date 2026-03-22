import { FormEvent, useState, type ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import type { Order } from '../types';

export function CheckoutPage(): ReactElement {
    const navigate = useNavigate();
    const { clearLocalCart } = useCart();
    const [status, setStatus] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
    const [showModal, setShowModal] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        setSubmitting(true);
        setStatus(null);
        setFieldErrors({});

        try {
            const payload = {
                shipping_name: String(formData.get('shipping_name') ?? ''),
                shipping_email: String(formData.get('shipping_email') ?? ''),
                shipping_phone: String(formData.get('shipping_phone') ?? ''),
                shipping_address_line_1: String(
                    formData.get('shipping_address_line_1') ?? '',
                ),
                shipping_address_line_2: String(
                    formData.get('shipping_address_line_2') ?? '',
                ),
                shipping_city: String(formData.get('shipping_city') ?? ''),
                shipping_state: String(formData.get('shipping_state') ?? ''),
                shipping_postal_code: String(
                    formData.get('shipping_postal_code') ?? '',
                ),
                shipping_country: String(
                    formData.get('shipping_country') ?? 'PH',
                ),
            };

            // Edge case: Validate phone number
            if (!isValidPhone(payload.shipping_phone)) {
                setFieldErrors({ shipping_phone: 'Please enter a valid PH mobile number (09XXXXXXXXX or +639XXXXXXXXX).' });
                setStatus('Please correct the highlighted fields.');
                setSubmitting(false);
                return;
            }

            // Edge case: Check for excessive field lengths
            for (const [key, value] of Object.entries(payload)) {
                if (typeof value === 'string' && value.length > 255) {
                    setFieldErrors({ [key]: 'Value is too long.' });
                    setStatus('Please correct the highlighted fields.');
                    setSubmitting(false);
                    return;
                }
            }

            // Edge case: Check for empty required fields (should be covered by HTML, but double check)
            const requiredFields = [
                'shipping_name',
                'shipping_email',
                'shipping_address_line_1',
                'shipping_city',
                'shipping_postal_code',
                'shipping_country',
            ] as const;
            for (const field of requiredFields) {
                if (!payload[field]) {
                    setFieldErrors({ [field]: 'This field is required.' });
                    setStatus('Please correct the highlighted fields.');
                    setSubmitting(false);
                    return;
                }
            }

            const checkoutResponse = await api.post<Order>(
                '/orders/checkout',
                payload,
            );
            const order = checkoutResponse.data;

            clearLocalCart();
            setCreatedOrder(order);
            setShowModal(true);
        } catch (error: any) {
            if (
                error.response &&
                error.response.data &&
                error.response.data.errors
            ) {
                setFieldErrors(error.response.data.errors);
                setStatus('Please correct the highlighted fields.');
            } else {
                setStatus(
                    'Checkout failed. Please verify cart and shipping info.',
                );
            }
        } finally {
            setSubmitting(false);
        }
    };

    // Edge case: Validate phone number format (PH mobile or +63)
    function isValidPhone(phone: string): boolean {
        return /^((\+63)|0)9\d{9}$/.test(phone.trim());
    }

    return (
        <section className="panel">
            <h1>Checkout</h1>
            <p className="helper-text">
                Please provide complete shipping details.
            </p>
            <form onSubmit={handleSubmit} className="checkout-grid">
                <input
                    name="shipping_name"
                    placeholder="Full name (Juan Dela Cruz)"
                    required
                    style={
                        fieldErrors.shipping_name ? { borderColor: 'red' } : {}
                    }
                />
                {fieldErrors.shipping_name && (
                    <span className="error-text">
                        {fieldErrors.shipping_name}
                    </span>
                )}
                <input
                    name="shipping_email"
                    type="email"
                    placeholder="Email"
                    required
                    style={
                        fieldErrors.shipping_email ? { borderColor: 'red' } : {}
                    }
                />
                {fieldErrors.shipping_email && (
                    <span className="error-text">
                        {fieldErrors.shipping_email}
                    </span>
                )}
                <input
                    name="shipping_phone"
                    placeholder="Mobile number (09XXXXXXXXX or +639XXXXXXXXX)"
                    required
                    style={
                        fieldErrors.shipping_phone ? { borderColor: 'red' } : {}
                    }
                />
                {fieldErrors.shipping_phone && (
                    <span className="error-text">
                        {fieldErrors.shipping_phone}
                    </span>
                )}
                <input
                    name="shipping_address_line_1"
                    placeholder="House/Lot No., Street, Subdivision"
                    required
                    style={
                        fieldErrors.shipping_address_line_1
                            ? { borderColor: 'red' }
                            : {}
                    }
                />
                {fieldErrors.shipping_address_line_1 && (
                    <span className="error-text">
                        {fieldErrors.shipping_address_line_1}
                    </span>
                )}
                <input
                    name="shipping_address_line_2"
                    placeholder="Barangay (optional)"
                    style={
                        fieldErrors.shipping_address_line_2
                            ? { borderColor: 'red' }
                            : {}
                    }
                />
                {fieldErrors.shipping_address_line_2 && (
                    <span className="error-text">
                        {fieldErrors.shipping_address_line_2}
                    </span>
                )}
                <input
                    name="shipping_city"
                    placeholder="City / Municipality"
                    required
                    style={
                        fieldErrors.shipping_city ? { borderColor: 'red' } : {}
                    }
                />
                {fieldErrors.shipping_city && (
                    <span className="error-text">
                        {fieldErrors.shipping_city}
                    </span>
                )}
                <input
                    name="shipping_state"
                    placeholder="Province / Region"
                    required
                    style={
                        fieldErrors.shipping_state ? { borderColor: 'red' } : {}
                    }
                />
                {fieldErrors.shipping_state && (
                    <span className="error-text">
                        {fieldErrors.shipping_state}
                    </span>
                )}
                <input
                    name="shipping_postal_code"
                    placeholder="ZIP Code"
                    required
                    style={
                        fieldErrors.shipping_postal_code
                            ? { borderColor: 'red' }
                            : {}
                    }
                />
                {fieldErrors.shipping_postal_code && (
                    <span className="error-text">
                        {fieldErrors.shipping_postal_code}
                    </span>
                )}
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Processing...' : 'Place Order'}
                </button>
            </form>
            {status && <p>{status}</p>}

            {showModal && createdOrder && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0,0,0,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                    }}
                    onClick={() => {
                        setShowModal(false);
                    }}
                >
                    <div
                        style={{
                            background: '#fff',
                            padding: '1.25rem',
                            borderRadius: 8,
                            minWidth: 320,
                            maxWidth: 520,
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2>Order Created</h2>
                        <p>
                            Order #{createdOrder.id} was created successfully.
                        </p>
                        <div
                            style={{
                                display: 'flex',
                                gap: '0.5rem',
                                justifyContent: 'flex-end',
                                marginTop: '1rem',
                            }}
                        >
                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    navigate('/store');
                                }}
                                style={{
                                    background: '#2b8a3e',
                                    color: '#fff',
                                    border: 'none',
                                    padding: '0.5rem 0.75rem',
                                    borderRadius: 4,
                                }}
                            >
                                Continue Shopping
                            </button>
                            <button
                                onClick={() => navigate('/store/dashboard')}
                                style={{
                                    background: '#2b8a3e',
                                    color: '#fff',
                                    border: 'none',
                                    padding: '0.5rem 0.75rem',
                                    borderRadius: 4,
                                }}
                            >
                                View Order
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .error-text {
                    color: red;
                    font-size: 0.9em;
                    margin-bottom: 0.5em;
                }
            `}</style>
        </section>
    );
}
