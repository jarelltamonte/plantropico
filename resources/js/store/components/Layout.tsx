import { Link, NavLink } from 'react-router-dom';
import type { PropsWithChildren, ReactElement } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export function Layout({ children }: PropsWithChildren): ReactElement {
    const { isAuthenticated, isAdmin, user, logout } = useAuth();
    const { items } = useCart();

    return (
        <div className="store-shell">
            <header className="store-header">
                <Link to="/store" className="brand">
                    <span className="brand-mark">🌿</span>
                    Plantropico
                </Link>

                <nav className="main-nav">
                    <NavLink to="/store">Shop</NavLink>
                    {isAuthenticated && !isAdmin && (
                        <NavLink to="/store/dashboard">Orders</NavLink>
                    )}
                    {isAdmin && <NavLink to="/store/admin/orders">Orders</NavLink>}
                    {isAdmin && <NavLink to="/store/admin/products">Products</NavLink>}
                    {!isAdmin && <NavLink to="/store/cart">Cart ({items.length})</NavLink>}
                </nav>

                <div className="auth-actions">
                    {isAuthenticated ? (
                        <>
                            <span className="user-chip">{user?.name}</span>
                            <button onClick={() => void logout()}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/store/login" className="ghost-link">
                                Login
                            </Link>
                            <Link to="/store/register" className="ghost-link">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </header>
            <main className="store-main">{children}</main>
        </div>
    );
}
