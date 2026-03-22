import { useEffect, useState, type ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import type { Category, PaginatedResponse, Product } from '../types';
import { formatPHP } from '../utils/currency';

export function ProductListPage(): ReactElement {
    const { isAuthenticated } = useAuth();
    const { addToCart } = useCart();
    const [cartAnim, setCartAnim] = useState<{ [id: number]: boolean }>({});
    const [products, setProducts] = useState<PaginatedResponse<Product> | null>(
        null,
    );
    const [categories, setCategories] = useState<Category[]>([]);
    const [categoryCounts, setCategoryCounts] = useState<{ [id: number]: number }>({});
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [page, setPage] = useState(1);
    const navigate = useNavigate();

    useEffect(() => {
        void api
            .get<PaginatedResponse<Category>>('/categories')
            .then(({ data }) => {
                setCategories(data.data);
            });
        // Fetch product counts per category
        void api
            .get<PaginatedResponse<Product>>('/products?per_page=10000')
            .then(({ data }) => {
                const counts: { [id: number]: number } = {};
                data.data.forEach((product: Product) => {
                    if (product.category_id in counts) {
                        counts[product.category_id]++;
                    } else {
                        counts[product.category_id] = 1;
                    }
                });
                setCategoryCounts(counts);
            });
    }, []);

    useEffect(() => {
        const params = new URLSearchParams();
        params.set('page', String(page));
        params.set('per_page', '12');
        if (search.trim()) {
            params.set('search', search.trim());
        }
        if (selectedCategory) {
            params.set('category_id', selectedCategory);
        }

        void api
            .get<PaginatedResponse<Product>>(`/products?${params.toString()}`)
            .then(({ data }) => setProducts(data));
    }, [page, search, selectedCategory]);

    const handleLogin = () => {
        navigate('/login');
    };

    return (
        <section className="stack-gap">
            <article className="hero-panel">
                <p className="hero-kicker">Urban Jungle Collection</p>
                <h1>Find plants that make your space feel alive.</h1>
                <p>
                    Discover plants that bring life, color, and calm to any space—whether you’re growing a garden or just starting with your first leaf.
                </p>
            </article>

            <div className="panel filters">
                <input
                    type="search"
                    placeholder="Search plants"
                    value={search}
                    onChange={(event) => {
                        setPage(1);
                        setSearch(event.target.value);
                    }}
                />
                <select
                    value={selectedCategory}
                    onChange={(event) => {
                        setPage(1);
                        setSelectedCategory(event.target.value);
                    }}
                >
                    <option value="">All categories</option>
                    {categories.map((category) => (
                        <option key={category.id} value={String(category.id)}>
                            {category.name}
                            {typeof categoryCounts[category.id] === 'number' ? `  (${categoryCounts[category.id]})` : ''}
                        </option>
                    ))}
                </select>
            </div>

            <div className="product-grid">
                {products?.data.map((product) => (
                    <article
                        key={product.id}
                        className="panel product-card clickable-card"
                        onClick={(e) => {
                            // Prevent click if Add to cart button is pressed
                            if ((e.target as HTMLElement).tagName === 'BUTTON')
                                return;
                            window.location.href = `/store/products/${product.id}`;
                        }}
                        style={{
                            cursor: 'pointer',
                            transition: 'box-shadow 0.2s, transform 0.2s',
                        }}
                    >
                        {product.image_url ? (
                            <img src={product.image_url} alt={product.name} />
                        ) : (
                            <div className="image-placeholder">No image</div>
                        )}
                        <h3 className="product-title">{product.name}</h3>
                        <p>{product.description.slice(0, 100)}...</p>
                        <div className="product-meta">
                            <strong>{formatPHP(product.price)}</strong>
                            {product.stock === 0 ? (
                                <span className="out-of-stock" style={{ color: 'red', marginLeft: 8 }}>
                                    Out of Stock
                                </span>
                            ) : (
                                <span>Stock: {product.stock}</span>
                            )}
                        </div>
                        <div className="row-actions">
                            <Link
                                to={`/store/products/${product.id}`}
                                onClick={(e) => e.stopPropagation()}
                                style={{ textDecoration: 'none' }}
                            >
                                View
                            </Link>
                            <button
                                onClick={async (e) => {
                                    if (product.stock === 0) return;
                                    e.stopPropagation();
                                    if (!isAuthenticated) {
                                        navigate('/store/login');
                                        return;
                                    }
                                    await addToCart(product.id, 1);
                                    setCartAnim((prev) => ({
                                        ...prev,
                                        [product.id]: true,
                                    }));
                                    setTimeout(
                                        () =>
                                            setCartAnim((prev) => ({
                                                ...prev,
                                                [product.id]: false,
                                            })),
                                        800,
                                    );
                                }}
                                disabled={product.stock === 0}
                                style={{
                                    ...(cartAnim[product.id]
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
                                    : cartAnim[product.id]
                                    ? '✓ Added!'
                                    : 'Add to cart'}
                            </button>
                        </div>
                    </article>
                ))}
            </div>
            <style>{`
                .product-card.clickable-card:hover {
                    box-shadow: 0 4px 16px rgba(60,60,60,0.15);
                    transform: translateY(-2px) scale(1.02);
                }
                .product-card.clickable-card {
                    transition: box-shadow 0.2s, transform 0.2s;
                }
                .product-card {
                    position: relative;
                    min-height: 320px;
                    padding-bottom: 5rem; /* reserve more space for actions */
                }
                .product-meta {
                    margin-bottom: 1.25rem; /* increase distance from actions */
                }
                .row-actions {
                    position: absolute;
                    right: 1rem;
                    bottom: 1rem;
                    display: flex;
                    gap: 0.5rem;
                    align-items: center;
                }
                .row-actions a {
                    color: inherit;
                    text-decoration: underline;
                }
            `}</style>

            {products && (
                <div className="pagination-row">
                    <button
                        disabled={products.current_page <= 1}
                        onClick={() =>
                            setPage((current) => Math.max(1, current - 1))
                        }
                    >
                        Previous
                    </button>
                    <span>
                        Page {products.current_page} of {products.last_page}
                    </span>
                    <button
                        disabled={products.current_page >= products.last_page}
                        onClick={() =>
                            setPage((current) =>
                                Math.min(products.last_page, current + 1),
                            )
                        }
                    >
                        Next
                    </button>
                </div>
            )}
            {!isAuthenticated && (
                <div className="login-required">
                    <p>Please log in to view this page.</p>
                    <button onClick={handleLogin}>Log in</button>
                </div>
            )}
        </section>
    );
}
