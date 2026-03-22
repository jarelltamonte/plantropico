import { useEffect, useState, type ReactElement } from 'react';
import { api } from '../api/client';
import type { Order, PaginatedResponse } from '../types';
import { formatPHP } from '../utils/currency';

export function AdminOrderPage(): ReactElement {
    const [orders, setOrders] = useState<Order[]>([]);

    const loadData = async () => {
        const ordersResponse = await api.get<PaginatedResponse<Order>>(
            '/orders?per_page=50',
        );
        setOrders(ordersResponse.data.data);
    };

    useEffect(() => {
        void loadData();
    }, []);

    const updateOrderStatus = async (orderId: number, status: string) => {
        await api.patch(`/orders/${orderId}/status`, { status });
        await loadData();
    };

    return (
        <section className="stack-gap">
            <h1>Admin Order Management</h1>
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Order #</th>
                        <th>Status</th>
                        <th>Payment</th>
                        <th>Total</th>
                        <th>Customer</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.status}</td>
                            <td>{order.payment_status}</td>
                            <td>{formatPHP(order.total_amount)}</td>
                            <td>{order.shipping_name}</td>
                            <td>
                                <select
                                    value={order.status}
                                    onChange={(event) =>
                                        updateOrderStatus(
                                            order.id,
                                            event.target.value,
                                        )
                                    }
                                >
                                    <option value="pending">pending</option>
                                    <option value="paid">paid</option>
                                    <option value="processing">
                                        processing
                                    </option>
                                    <option value="shipped">shipped</option>
                                    <option value="delivered">delivered</option>
                                    <option value="cancelled">cancelled</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
