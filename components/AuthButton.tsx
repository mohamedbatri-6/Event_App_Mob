import { theme } from "@/constants/theme";
import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";

type Props = {
    title: string;
    onPress: () => void;
    variant?: "primary" | "outline";
    style?: ViewStyle;
};

export default function AuthButton({ title, onPress, variant = "primary", style }: Props) {
    const isPrimary = variant === "primary";

    return (
        <Pressable
            onPress={onPress}
            style={[styles.base, isPrimary ? styles.primary : styles.outline, style]}
        >
            <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textOutline]}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        height: 54,
        borderRadius: theme.radius.xl,
        alignItems: "center",
        justifyContent: "center",
    },
    primary: {
        backgroundColor: theme.colors.primary,
    },
    outline: {
        backgroundColor: "transparent",
        borderWidth: 1.5,
        borderColor: theme.colors.outline,
    },
    text: {
        fontSize: 16,
        fontWeight: "700",
    },
    textPrimary: { color: theme.colors.text },
    textOutline: { color: theme.colors.link },
});
