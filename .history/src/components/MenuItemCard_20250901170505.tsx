import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Modal } from 'react-native';
import { MenuItem } from '../types';
import { colors } from '../theme/colors';
import QuantityStepper from './QuantityStepper';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../data/mock';


export default function MenuItemCard({ item }: { item: MenuItem }) {
    const { add } = useCart();
    const [open, setOpen] = useState(false);
    const [qty, setQty] = useState(1);


    return (
        <>
            <Pressable onPress={() => setOpen(true)} style={styles.card}>
                <Image source={{ uri: item.image || 'https://picsum.photos/seed/' + item.id + '/120' }} style={styles.img} />
                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>{item.name}</Text>
                    <Text style={styles.desc}>{item.description}</Text>
                    <Text style={styles.price}>{formatBRL(item.price)}</Text>
                </View>
            </Pressable>


            <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
                <View style={styles.modalBg}>
                    <View style={styles.modal}>
                        <Text style={styles.title}>{item.name}</Text>
                        <Text style={styles.desc}>{item.description}</Text>
                        <QuantityStepper value={qty} onChange={setQty} />
                        <Pressable onPress={() => { for (let i = 0; i < qty; i++) add(item); setOpen(false); setQty(1); }} style={styles.primaryBtn}>
                            <Text style={styles.primaryTxt}>Adicionar • {formatBRL(item.price * qty)}</Text>
                        </Pressable>
                        <Pressable onPress={() => setOpen(false)} style={styles.cancel}><Text>Cancelar</Text></Pressable>
                    </View>
                </View>
            </Modal>
        </>
    );
}


const styles = StyleSheet.create({
    card: { flexDirection: 'row', gap: 12, padding: 12, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: colors.border },
    img: { width: 64, height: 64, borderRadius: 8, backgroundColor: '#eee' },
    title: { fontWeight: '700', fontSize: 16 },
    desc: { color: colors.muted, marginTop: 2 },
    price: { marginTop: 8, color: colors.primary, fontWeight: '700' },
    modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.15)', justifyContent: 'flex-end' },
    modal: { backgroundColor: '#fff', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, gap: 12 },
    primaryBtn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
    primaryTxt: { color: '#fff', fontWeight: '700' },
    cancel: { alignSelf: 'center', paddingVertical: 8 },
});