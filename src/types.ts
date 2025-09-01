export type MenuItem = {
    id: string;
    name: string;
    description: string;
    price: number; // cents
    image?: string;
    category: string;
};


export type OrderItem = { item: MenuItem; qty: number };


export type Order = {
    id: string;
    createdAt: string;
    items: OrderItem[];
    total: number; // cents
    status: 'pending' | 'paid' | 'delivered';
};