import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { colors } from '../theme/colors';


export default function LoginScreen({ navigation }: any) {
    const [phone, setPhone] = useState('');
    return (
        <View style={styles.wrap}>
            <Text style={styles.title}>Identificação</Text>
            <TextInput placeholder="Informe seu WhatsApp" keyboardType='phone-pad' value={phone} onChangeText={setPhone} style={styles.input} />
            <Pressable onPress={() => navigation.replace('Main')} style={styles.btn}><Text style={styles.btnTxt}>Acessar</Text></Pressable>
            <Pressable onPress={() => navigation.navigate('Register')} style={styles.link}><Text>Criar nova conta</Text></Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: '#fff', padding: 16 },
    title: { fontSize: 16, color: colors.muted, marginBottom: 8 },
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 12, marginBottom: 12 },
    btn: { backgroundColor: colors.primary, padding: 12, borderRadius: 10, alignItems: 'center' },
    btnTxt: { color: '#fff', fontWeight: '700' },
    link: { alignSelf: 'center', marginTop: 12 },
});