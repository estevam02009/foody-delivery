import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';


export default function QuantityStepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
    return (
        <View style={styles.row}>
            <Pressable onPress={() => onChange(Math.max(1, value - 1))} style={styles.btn}><Text style={styles.btnTxt}>-</Text></Pressable>
            <Text style={styles.qty}>{value}</Text>
            <Pressable onPress={() => onChange(value + 1)} style={styles.btn}><Text style={styles.btnTxt}>+</Text></Pressable>
        </View>
    );
}
const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    btn: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    btnTxt: { color: '#fff', fontWeight: '700' },
    qty: { width: 24, textAlign: 'center' }
});