import { useEffect, useState, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import { api } from '../api/client';
import type { Category, Product, PaginatedResponse } from '../types';
import { formatPHP } from '../utils/currency';

export function AdminProductPage(): ReactElement {
        const [sortKey, setSortKey] = useState<'product_number' | 'name' | 'category' | 'price' | 'stock'>('product_number');
        const [sortAsc, setSortAsc] = useState(true);
    const [categories, setCategories] = useState<Category[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [productNameInput, setProductNameInput] = useState('');
    const [nameWarning, setNameWarning] = useState('');
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteProductId, setDeleteProductId] = useState<number | null>(null);
    const [deleting, setDeleting] = useState(false);

    const loadData = async () => {
        const [categoriesResponse, productsResponse] = await Promise.all([
            api.get<PaginatedResponse<Category>>('/categories?per_page=100'),
            api.get<PaginatedResponse<Product>>('/products?per_page=100'),
        ]);
        setCategories(categoriesResponse.data.data);
        setProducts(productsResponse.data.data);
    };


    useEffect(() => {
        void loadData();
    }, []);

    const handleProductModalOpen = (product?: Product) => {
        setEditingProduct(product ?? null);
        setProductNameInput(product?.name ?? '');
        setNameWarning('');
        setShowProductModal(true);
    };

    const handleProductModalClose = () => {
        setEditingProduct(null);
        setShowProductModal(false);
    };

    const handleProductSubmit = async (
        event: React.FormEvent<HTMLFormElement>,
    ) => {
        event.preventDefault();
        if (nameWarning) {
            alert(nameWarning);
            return;
        }
        const formData = new FormData(event.currentTarget);
        if (editingProduct) {
            await api.put(`/products/${editingProduct.id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
        } else {
            await api.post('/products', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
        }
        handleProductModalClose();
        await loadData();
    };

    const handleDeleteProduct = async () => {
        if (!deleteProductId) return;
        setDeleting(true);
        try {
            const res = await api.delete(`/products/${deleteProductId}`);
            if (
                res.status === 200 ||
                res.status === 204 ||
                res.data.success ||
                res.data.status === 'success'
            ) {
                setDeleteProductId(null);
                setShowDeleteModal(false);
                await loadData();
            } else {
                const msg = res.data?.error || 'Failed to delete product.';
                alert(msg);
            }
        } catch (err: any) {
            let msg = 'Failed to delete product.';
            if (err && typeof err === 'object' && 'response' in err && err.response && err.response.data && err.response.data.error) {
                msg = err.response.data.error;
            }
            alert(msg);
            // Optionally log error: console.error(err);
        } finally {
            setDeleting(false);
        }
    };

    const openDeleteModal = (productId: number) => {
        setDeleteProductId(productId);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setDeleteProductId(null);
        setShowDeleteModal(false);
    };

    return (
        <section className="stack-gap">
            <h1 style={{ marginBottom: '2rem' }}>Admin Product Management</h1>
            <button
                style={{
                    fontWeight: 600,
                    padding: '0.5rem 1.2rem',
                    borderRadius: 8,
                    marginBottom: '1.5rem',
                }}
                onClick={() => handleProductModalOpen()}
            >
                Create Product
            </button>
            <div style={{ overflowX: 'auto' }}>
                <table
                    className="admin-table"
                    style={{
                        width: '100%',
                        borderCollapse: 'collapse',
                        background: '#fafbfc',
                    }}
                >
                    <thead>
                        <tr>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem', textAlign: 'center', cursor: 'pointer' }}
                                onClick={() => {
                                    setSortKey('product_number');
                                    setSortAsc(sortKey === 'product_number' ? !sortAsc : true);
                                }}>
                                # {sortKey === 'product_number' ? (sortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem' }}>Image</th>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem', cursor: 'pointer' }}
                                onClick={() => {
                                    setSortKey('name');
                                    setSortAsc(sortKey === 'name' ? !sortAsc : true);
                                }}>
                                Name {sortKey === 'name' ? (sortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem', cursor: 'pointer' }}
                                onClick={() => {
                                    setSortKey('category');
                                    setSortAsc(sortKey === 'category' ? !sortAsc : true);
                                }}>
                                Category {sortKey === 'category' ? (sortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem', cursor: 'pointer' }}
                                onClick={() => {
                                    setSortKey('price');
                                    setSortAsc(sortKey === 'price' ? !sortAsc : true);
                                }}>
                                Price {sortKey === 'price' ? (sortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem', textAlign: 'center', cursor: 'pointer' }}
                                onClick={() => {
                                    setSortKey('stock');
                                    setSortAsc(sortKey === 'stock' ? !sortAsc : true);
                                }}>
                                Stock {sortKey === 'stock' ? (sortAsc ? '▲' : '▼') : ''}
                            </th>
                            <th style={{ borderBottom: '1px solid #e3e6e8', padding: '0.75rem', textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            [...products].sort((a, b) => {
                                let aVal, bVal;
                                switch (sortKey) {
                                    case 'product_number':
                                        aVal = typeof a.product_number === 'number' && !isNaN(a.product_number) ? a.product_number : 0;
                                        bVal = typeof b.product_number === 'number' && !isNaN(b.product_number) ? b.product_number : 0;
                                        break;
                                    case 'name':
                                        aVal = a.name?.toLowerCase() ?? '';
                                        bVal = b.name?.toLowerCase() ?? '';
                                        break;
                                    case 'category':
                                        aVal = a.category?.name?.toLowerCase() ?? '';
                                        bVal = b.category?.name?.toLowerCase() ?? '';
                                        break;
                                    case 'price':
                                        aVal = typeof a.price === 'number' && !isNaN(a.price) ? a.price : 0;
                                        bVal = typeof b.price === 'number' && !isNaN(b.price) ? b.price : 0;
                                        break;
                                    case 'stock':
                                        aVal = typeof a.stock === 'number' && !isNaN(a.stock) ? a.stock : 0;
                                        bVal = typeof b.stock === 'number' && !isNaN(b.stock) ? b.stock : 0;
                                        break;
                                    default:
                                        aVal = 0;
                                        bVal = 0;
                                }
                                if (aVal < bVal) return sortAsc ? -1 : 1;
                                if (aVal > bVal) return sortAsc ? 1 : -1;
                                return 0;
                            }).map((product) => (
                                <tr key={product.id} className="admin-row">
                                <td style={{ borderBottom: '1px solid #f0f2f4', padding: '0.75rem', textAlign: 'center', fontWeight: 600 }}>{product.product_number ?? '-'}</td>
                                <td style={{ borderBottom: '1px solid #f0f2f4', padding: '0.75rem', textAlign: 'center' }}>
                                    {product.image_url ? (
                                        <img
                                            src={product.image_url}
                                            alt={product.name}
                                            style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, background: '#f3f3f3' }}
                                        />
                                    ) : product.image_path ? (
                                        <img
                                            src={`/storage/${product.image_path}`}
                                            alt={product.name}
                                            style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, background: '#f3f3f3' }}
                                        />
                                    ) : (
                                        <div className="image-placeholder" style={{ width: 48, height: 48, borderRadius: 8, background: '#f3f3f3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            No image
                                        </div>
                                    )}
                                </td>
                                <td style={{ borderBottom: '1px solid #f0f2f4', padding: '0.75rem' }}>{product.name}</td>
                                <td style={{ borderBottom: '1px solid #f0f2f4', padding: '0.75rem' }}>{product.category?.name ?? ''}</td>
                                <td style={{ borderBottom: '1px solid #f0f2f4', padding: '0.75rem' }}>{formatPHP(product.price)}</td>
                                <td style={{ borderBottom: '1px solid #f0f2f4', padding: '0.75rem', textAlign: 'center' }}>{product.stock}</td>
                                <td
                                    style={{
                                        borderBottom: '1px solid #f0f2f4',
                                        padding: '0.75rem',
                                        textAlign: 'center',
                                    }}
                                >
                                    <button
                                        style={{
                                            marginRight: '0.5rem',
                                            padding: '0.3rem 0.8rem',
                                            borderRadius: 6,
                                        }}
                                        onClick={() =>
                                            handleProductModalOpen(product)
                                        }
                                    >
                                        Edit
                                    </button>
                                    <button
                                        style={{
                                            padding: '0.3rem 0.8rem',
                                            borderRadius: 6,
                                        }}
                                        onClick={() =>
                                            openDeleteModal(product.id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showProductModal &&
                createPortal(
                    <div className="modal-overlay">
                        <div className="modal">
                            <h2>
                                {editingProduct
                                    ? 'Edit Product'
                                    : 'Create Product'}
                            </h2>
                            <form
                                onSubmit={handleProductSubmit}
                                className="stacked-form"
                            >
                                <input
                                    name="name"
                                    placeholder="Product name"
                                    value={productNameInput}
                                    onChange={e => {
                                        const val = e.target.value;
                                        setProductNameInput(val);
                                        const exists = products.some(p =>
                                            p.name.trim().toLowerCase() === val.trim().toLowerCase() && (!editingProduct || p.id !== editingProduct.id)
                                        );
                                        setNameWarning(exists ? 'A product with a similar name already exists.' : '');
                                    }}
                                    required
                                />
                                {nameWarning && (
                                    <div style={{ color: 'red', marginBottom: 8 }}>{nameWarning}</div>
                                )}
                                <textarea
                                    name="description"
                                    placeholder="Description"
                                    defaultValue={
                                        editingProduct?.description ?? ''
                                    }
                                    required
                                />
                                <input
                                    name="price"
                                    type="number"
                                    step="0.01"
                                    placeholder="Price"
                                    defaultValue={editingProduct?.price ?? ''}
                                    required
                                />
                                <input
                                    name="stock"
                                    type="number"
                                    placeholder="Stock"
                                    defaultValue={editingProduct?.stock ?? 0}
                                    required
                                />
                                <div style={{ marginBottom: 12 }}>
                                    <select
                                        name="category_id"
                                        defaultValue={editingProduct?.category_id ?? ''}
                                        required
                                        style={{ marginRight: 8 }}
                                    >
                                        <option value="">Select category</option>
                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <input
                                    name="image"
                                    type="file"
                                    accept="image/*"
                                />
                                <div className="modal-actions">
                                    <button type="submit">
                                        {editingProduct ? 'Update' : 'Create'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleProductModalClose}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>,
                    document.body,
                )}

            {showDeleteModal &&
                createPortal(
                    <div className="modal-overlay">
                        <div className="modal">
                            <h2>Delete Product</h2>
                            <p>Are you sure you want to delete this product?</p>
                            <div className="modal-actions">
                                <button
                                    onClick={handleDeleteProduct}
                                    disabled={deleting}
                                >
                                    {deleting ? 'Deleting...' : 'Delete'}
                                </button>
                                <button onClick={closeDeleteModal}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}

            <style>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.18);
                    z-index: 1000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .modal {
                    background: #fff;
                    border-radius: 12px;
                    box-shadow: 0 4px 24px rgba(0,0,0,0.18);
                    padding: 2rem;
                    min-width: 320px;
                    max-width: 420px;
                }
                .modal h2 {
                    margin-bottom: 1rem;
                }
                .modal-actions {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                .admin-table {
                    font-size: 1rem;
                }
                .admin-row {
                    transition: background 0.18s;
                }
                .admin-row:hover {
                    background: #f5f7fa;
                }
            `}</style>
        </section>
    );
}
