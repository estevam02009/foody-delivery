import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function Header() {
    return(
        <View style={styles.wrap}>
            <Text style={styles.logo}>Foody</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    wrap: {
        paddingVertical: 16,
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: '#fff'
    },
    logo: {
        fontSize: 24,
        fontWeight: "700",
        color: colors.primary
    }
})