export type UserRole = 'admin' | 'customer';

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
}

export interface Category {
    id: number;
    name: string;
    description: string | null;
}

export interface Product {
    id: number;
    category_id: number;
    category?: Category;
    name: string;
    slug: string;
    description: string;
    price: string;
    stock: number;
    product_number?: number | null;
    image_path?: string | null;
    image_url?: string | null;
    is_active: boolean;
}

export interface CartItem {
    id: number;
    user_id: number;
    product_id: number;
    quantity: number;
    product: Product;
}

export interface OrderItem {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    unit_price: string;
    line_total: string;
    product: Product;
}

export interface Order {
    id: number;
    user_id: number;
    status: string;
    payment_status: string;
    total_amount: string;
    shipping_name: string;
    shipping_email: string;
    shipping_phone: string | null;
    shipping_address_line_1: string;
    shipping_address_line_2: string | null;
    shipping_city: string;
    shipping_state: string | null;
    shipping_postal_code: string;
    shipping_country: string;
    created_at: string;
    items: OrderItem[];
}

export interface PaginatedResponse<T> {
    current_page: number;
    data: T[];
    last_page: number;
    per_page: number;
    total: number;
}
