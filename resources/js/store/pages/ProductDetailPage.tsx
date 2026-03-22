import { useEffect, useState, type ReactElement } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatPHP } from '../utils/currency';

export function ProductDetailPage(): ReactElement {
    const { productId } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product | null>(null);
    const [cartAnim, setCartAnim] = useState(false);

    useEffect(() => {
        if (!productId) {
            return;
        }

        void api.get<Product>(`/products/${productId}`).then(({ data }) => {
            setProduct(data);
        });
    }, [productId]);

    if (!product) {
        return <p>Loading product...</p>;
    }

    return (
        <article className="panel detail-card">
            {product.image_url ? (
                <img
                    src={product.image_url}
                    alt={product.name}
                    className="detail-image"
                />
            ) : (
                <div className="image-placeholder detail-image">No image</div>
            )}
            <div>
                <h1>{product.name}</h1>
                <p>{product.description}</p>
                <p>
                    Category: <strong>{product.category?.name ?? 'N/A'}</strong>
                </p>
                <p>
                    Price: <strong>{formatPHP(product.price)}</strong>
                </p>
                <p>
                    {product.stock === 0 ? (
                        <span className="out-of-stock" style={{ color: 'red', marginLeft: 8 }}>
                            Out of Stock
                        </span>
                    ) : (
                        <>
                            In stock: <strong>{product.stock}</strong>
                        </>
                    )}
                </p>
                <button
                    onClick={async () => {
                        if (product.stock === 0) return;
                        await addToCart(product.id, 1);
                        setCartAnim(true);
                        setTimeout(() => setCartAnim(false), 800);
                    }}
                    disabled={product.stock === 0}
                    style={{
                        ...(cartAnim
                            ? {
                                  background: '#4caf50',
                                  color: '#fff',
                                  transition: 'background 0.3s',
                              }
                            : {}),
                        ...(product.stock === 0
                            ? { background: '#ccc', color: '#888', cursor: 'not-allowed' }
                            : {}),
                    }}
                >
                    {product.stock === 0
                        ? 'Out of Stock'
                        : cartAnim
                        ? '✓ Added!'
                        : 'Add to cart'}
                </button>
            </div>
        </article>
    );
}
