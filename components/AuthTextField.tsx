import theme from "@/constants/theme";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (v: string) => void;
    secureTextEntry?: boolean;
    leftIcon?: React.ReactNode;
};

export default function AuthTextField({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry,
    leftIcon,
}: Props) {
    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>

            <View style={styles.inputRow}>
                <View style={styles.iconBox}>{leftIcon}</View>

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={theme.colors.textMuted}
                    secureTextEntry={secureTextEntry}
                    autoCapitalize="none"
                    style={styles.input}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginTop: 16 },
    label: {
        color: theme.colors.textMuted,
        fontSize: 12,
        letterSpacing: 1.2,
        fontWeight: "700",
        marginBottom: 10,
    },
    inputRow: {
        height: 54,
        borderRadius: theme.radius.xl,
        backgroundColor: theme.colors.inputBg,
        borderWidth: 1,
        borderColor: theme.colors.inputBorder,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
    },
    iconBox: {
        width: 34,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 6,
    },
    input: {
        flex: 1,
        color: theme.colors.text,
        fontSize: 15,
        paddingVertical: 0,
    },
});
