import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { colors } from "../theme/colors";

export default function WelcomeScreen({ navigation }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.logo}>Foody</Text>
            <Text style={styles.subtitle}>Bem-vindo(a) ao seu delivery</Text>
            <Pressable style={styles.btn}>
                <Text style={styles.btnTxt}>Acessar</Text>
            </Pressable>
            <Pressable style={styles.btn}>
                <Text style={styles.link}>Administrador</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.bg,
        padding: 24,
        gap: 12
    },
    logo: {
        fontSize: 48,
        fontWeight: "800",
        color: colors.primary,
    },
    subtitle: {
        color: colors.muted,
        marginBottom: 8
    },
    btn: {
        marginTop: 20,
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 8,
        backgroundColor: colors.primary,
    },
    btnTxt: {
        color: '#fff',
        fontWeight: "700",
    },
    link: {
        marginTop: 8,
    }
});
