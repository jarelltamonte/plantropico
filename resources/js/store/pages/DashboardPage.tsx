import { useEffect, useState, type ReactElement } from 'react';
import { api } from '../api/client';
import type { Order, PaginatedResponse } from '../types';
import { formatPHP } from '../utils/currency';

export function DashboardPage(): ReactElement {
    const MOCK_QR_URL =
        'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=mock-payment';
    const [orders, setOrders] = useState<Order[]>([]);
    // Track deleted order IDs
    const [deleted, setDeleted] = useState<number[]>([]);
    // Payment modal state
    const [paymentOrderId, setPaymentOrderId] = useState<number | null>(null);
    const [pendingPayments, setPendingPayments] = useState<number[]>([]);

    useEffect(() => {
        void api.get<PaginatedResponse<Order>>('/orders').then(({ data }) => {
            setOrders(data.data);
        });
    }, []);

    // Filter out deleted orders
    const visibleOrders = orders.filter((order) => !deleted.includes(order.id));
    // Only count spend for non-cancelled, non-deleted orders
    const totalSpend = visibleOrders
        .filter((order) => order.status !== 'cancelled')
        .reduce((sum, order) => sum + Number(order.total_amount), 0);

    // Find the order being paid for
    const paymentOrder = orders.find((o) => o.id === paymentOrderId);

    return (
        <section className="stack-gap">
            <h1>Order History</h1>

            <section className="quick-stats">
                <article className="stat-card">
                    <span>Total Orders</span>
                    <strong>{visibleOrders.length}</strong>
                </article>
                <article className="stat-card">
                    <span>Paid Orders</span>
                    <strong>
                        {
                            visibleOrders.filter(
                                (order) => order.payment_status === 'paid',
                            ).length
                        }
                    </strong>
                </article>
                <article className="stat-card">
                    <span>Total Spend</span>
                    <strong>{formatPHP(totalSpend)}</strong>
                </article>
            </section>

            {visibleOrders.length === 0 && <p>No orders yet.</p>}
            {visibleOrders.map((order) => (
                <article
                    key={order.id}
                    className="panel order-card"
                    style={{ position: 'relative', paddingTop: '2em' }}
                >
                    {/* X button at top right */}
                    {order.status === 'cancelled' && (
                        <button
                            style={{
                                position: 'absolute',
                                top: '0.5em',
                                right: '0.5em',
                                background: 'transparent',
                                color: '#888',
                                border: 'none',
                                fontSize: '1.5em',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                lineHeight: '1',
                            }}
                            title="Delete order"
                            onClick={async () => {
                                try {
                                    const res = await api.delete(
                                        `/orders/${order.id}`,
                                    );
                                    if (res.data.success) {
                                        setDeleted((prev) => [
                                            ...prev,
                                            order.id,
                                        ]);
                                    }
                                } catch (err) {
                                    alert('Failed to delete order.');
                                }
                            }}
                        >
                            ×
                        </button>
                    )}
                    <div>
                        <h3 style={{ margin: 0 }}>Order #{order.id}</h3>
                        <small>
                            {new Date(order.created_at).toLocaleString()}
                        </small>
                    </div>
                    <div
                        className="order-badges"
                        style={{ marginTop: '0.5em' }}
                    >
                        <span className="pill">{order.status}</span>
                        <span className="pill muted-pill">
                            payment: {order.payment_status}
                        </span>
                    </div>
                    <div style={{ marginTop: '1em' }}>
                        <strong>Total:</strong> {formatPHP(order.total_amount)}
                        <br />
                        <strong>Shipping:</strong> {order.shipping_name},{' '}
                        {order.shipping_address_line_1}, {order.shipping_city},{' '}
                        {order.shipping_state}, {order.shipping_postal_code}
                    </div>
                    <div style={{ marginTop: '1em' }}>
                        <strong>Ordered Plants:</strong>
                        <ul style={{ margin: '0.5em 0' }}>
                            {order.items.map((item) => (
                                <li key={item.id}>
                                    {item.product.name} x {item.quantity}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div
                        style={{
                            display: 'flex',
                            gap: '1em',
                            marginTop: '1em',
                        }}
                    >
                            {/* Pending orders: always allow payment/cancel unless payment is pending */}
                            {order.status === 'pending' && order.payment_status !== 'paid' ? (
                                <>
                                    <button
                                        style={{
                                            background: '#2b8a3e',
                                            color: '#fff',
                                            fontWeight: 600,
                                        }}
                                        onClick={() => setPaymentOrderId(order.id)}
                                    >
                                        Pending
                                    </button>
                                    <button
                                        style={{ background: '#f55', color: '#fff' }}
                                        onClick={async () => {
                                            const confirmed = window.confirm(
                                                'Are you sure you want to cancel this order?',
                                            );
                                            if (!confirmed) return;
                                            const res = await api.post(
                                                `/orders/${order.id}/cancel`,
                                            );
                                            if (res.data.status === 'cancelled') {
                                                setOrders((prev) =>
                                                    prev.map((o) =>
                                                        o.id === order.id
                                                            ? { ...o, status: 'cancelled' }
                                                            : o,
                                                    ),
                                                );
                                            }
                                        }}
                                        disabled={pendingPayments.includes(order.id)}
                                    >
                                        Cancel Order
                                    </button>
                                </>
                            ) : (
                                <button
                                    style={{
                                        background: '#aaa',
                                        color: '#fff',
                                        fontWeight: 600,
                                        cursor: 'not-allowed',
                                    }}
                                    disabled
                                >
                                    {order.payment_status === 'paid' ? 'Paid' :
                                        order.status === 'processing' ? 'Processing' :
                                        order.status === 'shipped' ? 'Shipped' :
                                        order.status === 'delivered' ? 'Delivered' :
                                        order.status === 'cancelled' ? 'Cancelled' :
                                        'Unavailable'}
                                </button>
                            )}
                    </div>
                    {/* Payment Modal */}
                    {paymentOrder && (
                        <div
                            style={{
                                position: 'fixed',
                                inset: 0,
                                background: 'rgba(0,0,0,0.4)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 1100,
                            }}
                            onClick={() => setPaymentOrderId(null)}
                        >
                            <div
                                style={{
                                    background: '#fff',
                                    padding: '1.5rem',
                                    borderRadius: 8,
                                    minWidth: 320,
                                    maxWidth: 420,
                                    textAlign: 'center',
                                }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <h2>Scan to Pay</h2>
                                <img
                                    src={MOCK_QR_URL}
                                    alt="QR Code"
                                    style={{
                                        width: 180,
                                        height: 180,
                                        margin: '1rem auto',
                                    }}
                                />
                                <div
                                    style={{
                                        margin: '1rem 0',
                                        fontSize: '1.1rem',
                                    }}
                                >
                                    <strong>Amount:</strong> {formatPHP(paymentOrder.total_amount)}
                                </div>
                                <div
                                    style={{
                                        marginBottom: '1rem',
                                        color: '#555',
                                    }}
                                >
                                    Please scan the QR code with your banking
                                    app to complete payment.
                                    <br />
                                    Reference: <b>Order #{paymentOrder.id}</b>
                                </div>
                                <button
                                    onClick={async () => {
                                        setPaymentOrderId(null);
                                        setPendingPayments((prev) => [
                                            ...prev,
                                            paymentOrder.id,
                                        ]);
                                        // Reload orders after payment completion
                                        try {
                                            const res = await api.get<PaginatedResponse<Order>>('/orders');
                                            setOrders(res.data.data);
                                            setPendingPayments((prev) => prev.filter(id => id !== paymentOrder.id));
                                        } catch (err) {
                                            // Optionally handle error
                                        }
                                    }}
                                    style={{
                                        background: '#2b8a3e',
                                        color: '#fff',
                                        border: 'none',
                                        padding: '0.5rem 1.25rem',
                                        borderRadius: 4,
                                        fontWeight: 600,
                                        fontSize: '1rem',
                                    }}
                                >
                                    Complete
                                </button>
                            </div>
                        </div>
                    )}
                </article>
            ))}
        </section>
    );
}
