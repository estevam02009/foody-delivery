import { MenuItem, Order } from '../types';


export const CATEGORIES = ['Burgers', 'Bebidas', 'Sobremesas'];


export const MENU: MenuItem[] = [
    { id: '1', name: 'Cheese Burger', description: 'Clássico com queijo.', price: 1890, category: 'Burgers', image: '' },
    { id: '2', name: 'Mega Burger', description: 'Duplo suculento.', price: 2590, category: 'Burgers', image: '' },
    { id: '3', name: 'Coca-Cola Lata', description: '350ml', price: 790, category: 'Bebidas', image: '' },
    { id: '4', name: 'Milkshake', description: 'Chocolate 500ml', price: 1590, category: 'Sobremesas', image: '' },
];


export const INITIAL_ORDERS: Order[] = [
    { id: 'A001', createdAt: new Date().toISOString(), items: [{ item: MENU[0], qty: 1 }], total: 1890, status: 'paid' },
];


export const formatBRL = (cents: number) => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });