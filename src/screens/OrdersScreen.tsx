import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../data/mock';


export default function OrdersScreen({ navigation }: any) {
    const { orders } = useCart();
    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <FlatList
                data={orders}
                keyExtractor={o => o.id}
                renderItem={({ item }) => (
                    <Pressable onPress={() => navigation.navigate('OrderDetails', { id: item.id })} style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
                        <Text style={{ fontWeight: '700' }}>Pedido {item.id}</Text>
                        <Text>{new Date(item.createdAt).toLocaleString()}</Text>
                        <Text>Total {formatBRL(item.total)}</Text>
                    </Pressable>
                )}
            />
        </View>
    );
}