import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors } from '../theme/colors';


export default function WelcomeScreen({ navigation }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.logo}>Foody</Text>
            <Text style={styles.subtitle}>Bem-vindo(a) ao seu delivery</Text>
            <Pressable onPress={() => navigation.navigate('Login')} style={styles.btn}><Text style={styles.btnTxt}>Acessar</Text></Pressable>
            <Pressable onPress={() => navigation.navigate('AdminLogin')} style={styles.link}><Text>Sou administrador</Text></Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', padding: 24, gap: 12 },
    logo: { fontSize: 48, color: colors.primary, fontWeight: '800' },
    subtitle: { color: colors.muted, marginBottom: 8 },
    btn: { backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 28, borderRadius: 10 },
    btnTxt: { color: '#fff', fontWeight: '700' },
    link: { marginTop: 8 },
});