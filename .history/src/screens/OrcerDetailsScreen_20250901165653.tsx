import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../data/mock';


export default function OrderDetailsScreen({ route }: any) {
    const { id } = route.params;
    const { orders } = useCart();
    const order = useMemo(() => orders.find(o => o.id === id), [orders, id]);
    if (!order) return <View style={{ padding: 16 }}><Text>Pedido não encontrado.</Text></View>;
    return (
        <View style={{ padding: 16, gap: 6 }}>
            <Text style={{ fontWeight: '700' }}>Detalhes do Pedido {order.id}</Text>
            {order.items.map(i => (
                <Text key={i.item.id}>{i.qty}x {i.item.name} • {formatBRL(i.item.price * i.qty)}</Text>
            ))}
            <Text style={{ marginTop: 8, fontWeight: '700' }}>Total {formatBRL(order.total)}</Text>
        </View>
    );
}