import theme from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AuthAlert({ message }: { message: string }) {
    if (!message) return null;

    return (
        <View style={styles.box}>
            <Text style={styles.text}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    box: {
        marginTop: 12,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: theme.radius.xl,
        backgroundColor: "rgba(255, 80, 80, 0.15)",
        borderWidth: 1,
        borderColor: "rgba(255, 80, 80, 0.25)",
    },
    text: {
        color: theme.colors.text,
        fontSize: 13,
        fontWeight: "600",
    },
});
