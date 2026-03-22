import { useState, type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPHP } from '../utils/currency';

export function CartPage(): ReactElement {
    const { items, total, updateCartItem, removeCartItem } = useCart();
    const [updatingItemId, setUpdatingItemId] = useState<number | null>(null);

    return (
        <section className="stack-gap">
            <h1>Your Cart</h1>
            {items.length === 0 && <p>Cart is empty.</p>}

            {items.map((item) => (
                <article key={item.id} className="panel cart-item">
                    <div>
                        <h3>{item.product.name}</h3>
                        <p>{formatPHP(item.product.price)}</p>
                    </div>
                    <div className="row-actions">
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5em',
                                width: '100%',
                                height: '100%',
                            }}
                        >
                            <button
                                style={{
                                    width: '1.8em',
                                    height: '1.8em',
                                    fontSize: '1.1em',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: 0,
                                    textAlign: 'center',
                                    verticalAlign: 'middle',
                                }}
                                disabled={
                                    updatingItemId === item.id ||
                                    item.quantity <= 1
                                }
                                onClick={async () => {
                                    if (
                                        item.quantity > 1 &&
                                        updatingItemId !== item.id
                                    ) {
                                        setUpdatingItemId(item.id);
                                        await updateCartItem(
                                            item.id,
                                            item.quantity - 1,
                                        );
                                        setUpdatingItemId(null);
                                    }
                                }}
                            >
                                −
                            </button>
                            <input
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                min={1}
                                value={item.quantity}
                                disabled={updatingItemId === item.id}
                                onBlur={async (event) => {
                                    const newValue = Number(event.target.value);
                                    if (
                                        !isNaN(newValue) &&
                                        newValue !== item.quantity &&
                                        newValue >= 1
                                    ) {
                                        setUpdatingItemId(item.id);
                                        await updateCartItem(item.id, newValue);
                                        setUpdatingItemId(null);
                                    }
                                }}
                            />
                            <button
                                style={{
                                    width: '1.8em',
                                    height: '1.8em',
                                    fontSize: '1.1em',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: 0,
                                    textAlign: 'center',
                                    verticalAlign: 'middle',
                                }}
                                disabled={updatingItemId === item.id}
                                onClick={async () => {
                                    if (updatingItemId !== item.id) {
                                        setUpdatingItemId(item.id);
                                        await updateCartItem(
                                            item.id,
                                            item.quantity + 1,
                                        );
                                        setUpdatingItemId(null);
                                    }
                                }}
                            >
                                +
                            </button>
                        </div>
                        <button
                            style={{
                                minWidth: '5.5em',
                                pointerEvents:
                                    updatingItemId === item.id
                                        ? 'none'
                                        : 'auto',
                            }}
                            onClick={async (e) => {
                                if (updatingItemId !== item.id) {
                                    setUpdatingItemId(item.id);
                                    await removeCartItem(item.id);
                                    setUpdatingItemId(null);
                                }
                            }}
                            disabled={updatingItemId === item.id}
                        >
                            Remove
                        </button>
                    </div>
                </article>
            ))}

            <div className="panel total-card">
                <h2>Total: {formatPHP(total)}</h2>
                <Link to="/store/checkout">Go to checkout</Link>
            </div>
        </section>
    );
}
