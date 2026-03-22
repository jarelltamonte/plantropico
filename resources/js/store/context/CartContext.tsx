import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type PropsWithChildren,
    type ReactElement,
} from 'react';
import { api } from '../api/client';
import { useAuth } from './AuthContext';
import type { CartItem } from '../types';

interface CartContextValue {
    items: CartItem[];
    total: number;
    loading: boolean;
    refreshCart: () => Promise<void>;
    addToCart: (productId: number, quantity?: number) => Promise<void>;
    updateCartItem: (itemId: number, quantity: number) => Promise<void>;
    removeCartItem: (itemId: number) => Promise<void>;
    clearLocalCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: PropsWithChildren): ReactElement {
    const { isAuthenticated } = useAuth();
    const [items, setItems] = useState<CartItem[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);

    const refreshCart = useCallback(async () => {
        if (!isAuthenticated) {
            setItems([]);
            setTotal(0);
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.get<{
                items: CartItem[];
                total: string;
            }>('/cart');
            setItems(data.items);
            setTotal(Number(data.total));
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    const addToCart = useCallback(
        async (productId: number, quantity = 1) => {
            await api.post('/cart/items', { product_id: productId, quantity });
            await refreshCart();
        },
        [refreshCart],
    );

    const updateCartItem = useCallback(
        async (itemId: number, quantity: number) => {
            await api.patch(`/cart/items/${itemId}`, { quantity });
            await refreshCart();
        },
        [refreshCart],
    );

    const removeCartItem = useCallback(
        async (itemId: number) => {
            await api.delete(`/cart/items/${itemId}`);
            await refreshCart();
        },
        [refreshCart],
    );

    const clearLocalCart = useCallback(() => {
        setItems([]);
        setTotal(0);
    }, []);

    useEffect(() => {
        void refreshCart();
    }, [refreshCart]);

    const value = useMemo(
        () => ({
            items,
            total,
            loading,
            refreshCart,
            addToCart,
            updateCartItem,
            removeCartItem,
            clearLocalCart,
        }),
        [
            addToCart,
            clearLocalCart,
            items,
            loading,
            refreshCart,
            removeCartItem,
            total,
            updateCartItem,
        ],
    );

    return (
        <CartContext.Provider value={value}>{children}</CartContext.Provider>
    );
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }

    return context;
}
