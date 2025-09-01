import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { colors } from "../theme/colors";

export default function WelcomeScreen({ navigation }: any) {
    return (
        <View style={styles.container}>
            <Text style={styles.logo}>Foody</Text>
            <Text style={styles.subtitle}>Bem-vindo(a) ao seu delivery</Text>
            <Pressable style={styles.btn}>
                <Text style={styles.btnText}>Acessar</Text>
            </Pressable>
            <Pressable style={styles.btn}>
                <Text>Administrador</Text>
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
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: colors.primary,
    },
    button: {
        marginTop: 20,
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 8,
        backgroundColor: colors.primary,
    },
    buttonText: {
        color: colors.white,
        fontWeight: "bold",
    },
});
