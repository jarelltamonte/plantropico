import type { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useAuth } from './context/AuthContext';
import { AdminProductPage } from './pages/AdminProductPage';
import { AdminOrderPage } from './pages/AdminOrderPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductListPage } from './pages/ProductListPage';
import { RegisterPage } from './pages/RegisterPage';

function RequireAuth({ children }: { children: ReactElement }): ReactElement {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/store/login" replace />;
    }

    return children;
}

function RequireAdmin({ children }: { children: ReactElement }): ReactElement {
    const { isAdmin } = useAuth();

    if (!isAdmin) {
        return <Navigate to="/store" replace />;
    }

    return children;
}

export default function App(): ReactElement {
    return (
        <Layout>
            <Routes>
                <Route path="/store" element={<ProductListPage />} />
                <Route
                    path="/store/products/:productId"
                    element={<ProductDetailPage />}
                />
                <Route path="/store/login" element={<LoginPage />} />
                <Route path="/store/register" element={<RegisterPage />} />
                <Route
                    path="/store/cart"
                    element={
                        <RequireAuth>
                            <CartPage />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/store/checkout"
                    element={
                        <RequireAuth>
                            <CheckoutPage />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/store/dashboard"
                    element={
                        <RequireAuth>
                            <DashboardPage />
                        </RequireAuth>
                    }
                />
                <Route
                    path="/store/admin/products"
                    element={
                        <RequireAuth>
                            <RequireAdmin>
                                <AdminProductPage />
                            </RequireAdmin>
                        </RequireAuth>
                    }
                />
                <Route
                    path="/store/admin/orders"
                    element={
                        <RequireAuth>
                            <RequireAdmin>
                                <AdminOrderPage />
                            </RequireAdmin>
                        </RequireAuth>
                    }
                />
                <Route path="*" element={<Navigate to="/store" replace />} />
            </Routes>
        </Layout>
    );
}
