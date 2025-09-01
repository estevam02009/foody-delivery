import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, TextInput, Alert, Linking } from 'react-native';
import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';
import { formatBRL } from '../data/mock';


export default function CheckoutScreen({ navigation }: any) {
    const { items, total, remove, setQty, clear, addOrder } = useCart();
    const [address, setAddress] = useState('');
    const [note, setNote] = useState('');


    const finalize = async () => {
        if (items.length === 0) return;
        const orderId = Math.random().toString(36).slice(2, 7).toUpperCase();
        addOrder({ id: orderId, createdAt: new Date().toISOString(), items: [...items], total, status: 'paid' });


        // WhatsApp deep link (user phone not required for now)
        const summary = items.map(i => `${i.qty}x ${i.item.name} - ${formatBRL(i.item.price * i.qty)}`).join('%0A');
        const msg = `Pedido ${orderId}%0A${summary}%0ATotal: ${formatBRL(total)}%0AEndereço: ${encodeURIComponent(address)}%0AObs: ${encodeURIComponent(note)}`;
        const wa = `https://wa.me/?text=${msg}`;
        try { await Linking.openURL(wa); } catch { }


        clear();
        navigation.replace('Success');
    };


    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <FlatList
                data={items}
                keyExtractor={(x) => x.item.id}
                ListHeaderComponent={<Text style={styles.header}>Finalizar Pedido</Text>}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={{ flex: 1 }}>{item.item.name}</Text>
                        <TextInput keyboardType='number-pad' style={styles.qty} value={String(item.qty)} onChangeText={(t) => setQty(item.item.id, Math.max(1, Number(t) || 1))} />
                        <Text style={styles.price}>{formatBRL(item.item.price * item.qty)}</Text>
                        <Pressable onPress={() => remove(item.item.id)}><Text style={{ color: colors.muted }}>Excluir</Text></Pressable>
                    </View>
                )}
                ListFooterComponent={
                    <View style={{ padding: 16, gap: 8 }}>
                        <TextInput placeholder="Endereço de entrega" value={address} onChangeText={setAddress} style={styles.input} />
                        <TextInput placeholder="Observações" value={note} onChangeText={setNote} style={[styles.input, { height: 80 }]} multiline />
                        <Text style={styles.total}>Total: {formatBRL(total)}</Text>
                        <Pressable onPress={finalize} style={styles.btn}><Text style={styles.btnTxt}>Finalizar Pedido</Text></Pressable>
                    </View>
                }
            />
        </View>
    );
}


const styles = StyleSheet.create({
    header: { fontSize: 16, padding: 16, fontWeight: '700' },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
    qty: { width: 40, height: 32, borderWidth: 1, borderColor: '#eee', borderRadius: 6, textAlign: 'center' },
    price: { marginLeft: 'auto', fontWeight: '700' },
    input: { borderWidth: 1, borderColor: '#eee', borderRadius: 10, padding: 12 },
    total: { fontWeight: '800', alignSelf: 'flex-end', marginTop: 8 },
    btn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 8 },
    btnTxt: { color: '#fff', fontWeight: '700' },
});