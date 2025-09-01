import React, { createContext, useContext, useMemo, useState } from 'react';
import { MenuItem, Order, OrderItem } from '../types';
import { INITIAL_ORDERS } from '../data/mock';


interface CartCtx {
    items: OrderItem[];
    add: (item: MenuItem) => void;
    remove: (id: string) => void;
    setQty: (id: string, qty: number) => void;
    clear: () => void;
    total: number;
    orders: Order[];
    addOrder: (o: Order) => void;
}


const Ctx = createContext<CartCtx | null>(null);
export const useCart = () => useContext(Ctx!);


export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<OrderItem[]>([]);
    const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);


    const add = (item: MenuItem) => {
        setItems(prev => {
            const found = prev.find(x => x.item.id === item.id);
            if (found) return prev.map(x => x.item.id === item.id ? { ...x, qty: x.qty + 1 } : x);
            return [...prev, { item, qty: 1 }];
        });
    };
    const remove = (id: string) => setItems(prev => prev.filter(x => x.item.id !== id));
    const setQty = (id: string, qty: number) => setItems(prev => prev.map(x => x.item.id === id ? { ...x, qty } : x));
    const clear = () => setItems([]);
    const total = useMemo(() => items.reduce((s, i) => s + i.item.price * i.qty, 0), [items]);
    const addOrder = (o: Order) => setOrders(prev => [o, ...prev]);


    return (
        <Ctx.Provider value={{ items, add, remove, setQty, clear, total, orders, addOrder }}>{children}</Ctx.Provider>
    );
};