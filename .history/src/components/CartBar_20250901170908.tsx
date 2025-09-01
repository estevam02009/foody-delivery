import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';
import { colors } from '../theme/colors';
import { formatBRL } from '../data/mock';
import { useNavigation } from '@react-navigation/native';


export default function CartBar() {
    const cart = useCart();
    const nav = useNavigation<any>();
    if (!cart || cart.items.length === 0) return null;
    return (
        <Pressable onPress={() => nav.navigate('Checkout')} style={styles.wrap}>
            <Text style={styles.txt}>Ver carrinho • {formatBRL(cart.total)}</Text>
        </Pressable>
    );
}


const styles = StyleSheet.create({
    wrap: { position: 'absolute', left: 16, right: 16, bottom: 16, backgroundColor: colors.primary, padding: 14, borderRadius: 14, alignItems: 'center' },
    txt: { color: '#fff', fontWeight: '700' },
});