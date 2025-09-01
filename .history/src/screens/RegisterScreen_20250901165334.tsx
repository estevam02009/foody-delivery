import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { colors } from '../theme/colors';


export default function RegisterScreen({ navigation }: any) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [pass, setPass] = useState('');
    return (
        <View style={styles.wrap}>
            <Text style={styles.title}>Criar nova conta</Text>
            <TextInput placeholder="Nome" value={name} onChangeText={setName} style={styles.input} />
            <TextInput placeholder="WhatsApp" value={phone} onChangeText={setPhone} style={styles.input} keyboardType='phone-pad' />
            <TextInput placeholder="Senha" value={pass} onChangeText={setPass} style={styles.input} secureTextEntry />
            <Pressable onPress={() => navigation.replace('Main')} style={styles.btn}><Text style={styles.btnTxt}>Criar conta</Text></Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
    title: { fontSize: 16, color: colors.muted, marginBottom: 8 },
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginBottom: 12 },
    btn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
    btnTxt: { color: '#fff', fontWeight: '700' },
});