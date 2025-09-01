import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';


export default function AdminLoginScreen({ navigation }: any) {
    const [pass, setPass] = useState('');
    const login = () => pass === '123456' ? navigation.replace('AdminHome') : null;
    return (
        <View style={styles.wrap}>
            <Text style={styles.title}>Acesso ao painel</Text>
            <TextInput placeholder="Senha" secureTextEntry value={pass} onChangeText={setPass} style={styles.input} />
            <Pressable onPress={login} style={styles.btn}><Text style={styles.btnTxt}>Entrar</Text></Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
    title: { fontSize: 16, color: colors.muted, marginBottom: 8 },
    input: { borderWidth: 1, borderColor: '#eee', borderRadius: 10, padding: 12, marginBottom: 12 },
    btn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
    btnTxt: { color: '#fff', fontWeight: '700' },
});