import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors } from '../theme/colors';


export default function SuccessScreen({ navigation }: any) {
    return (
        <View style={styles.wrap}>
            <Text style={styles.logo}>Foody</Text>
            <Text style={styles.msg}>Pedido enviado com sucesso.</Text>
            <Pressable onPress={() => navigation.replace('Main')} style={styles.btn}><Text style={styles.btnTxt}>Voltar ao início</Text></Pressable>
        </View>
    );
}
const styles = StyleSheet.create({
    wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', gap: 10 },
    logo: { fontSize: 40, color: colors.primary, fontWeight: '800' },
    msg: { color: colors.muted },
    btn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 8, paddingHorizontal: 20 },
    btnTxt: { color: '#fff', fontWeight: '700' },
});