import { type ReactElement } from 'react';

export function AdminDashboardPage(): ReactElement {
    // Only dashboard navigation here

    return (
        <section className="stack-gap">
            <h1>Admin Dashboard</h1>
            <div className="admin-nav-grid">
                <a href="/store/admin/products" className="admin-nav-card">
                    <span
                        role="img"
                        aria-label="products"
                        style={{ fontSize: '2rem' }}
                    >
                        🌱
                    </span>
                    <div>Product Management</div>
                    <p>Manage, add, edit, and delete products.</p>
                </a>
                <a href="/store/admin/orders" className="admin-nav-card">
                    <span
                        role="img"
                        aria-label="orders"
                        style={{ fontSize: '2rem' }}
                    >
                        📦
                    </span>
                    <div>Order Management</div>
                    <p>View and update customer orders.</p>
                </a>
            </div>
            <style>{`
                .admin-nav-grid {
                    display: flex;
                    gap: 2rem;
                    margin-top: 2rem;
                    justify-content: center;
                }
                .admin-nav-card {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    background: #f8f8f8;
                    border-radius: 12px;
                    padding: 2rem 1.5rem;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
                    text-decoration: none;
                    color: #222;
                    min-width: 220px;
                    transition: box-shadow 0.2s;
                }
                .admin-nav-card:hover {
                    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
                }
                .admin-nav-card div {
                    font-size: 1.2rem;
                    font-weight: 600;
                    margin-top: 0.5rem;
                }
                .admin-nav-card p {
                    margin-top: 0.5rem;
                    font-size: 1rem;
                    color: #555;
                }
            `}</style>
        </section>
    );
}
