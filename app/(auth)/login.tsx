import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import AuthAlert from "@/components/AuthAlert";
import AuthButton from "@/components/AuthButton";
import AuthTextField from "@/components/AuthTextField";
import theme from "@/constants/theme";
import { signIn } from "@/services/authService";

export default function LoginScreen() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const bgColors = [theme.colors.bgTop, theme.colors.bgMid, theme.colors.bgBottom] as const;

    return (
        <LinearGradient colors={bgColors} style={styles.bg}>
            <SafeAreaView style={styles.safe}>
                <KeyboardAvoidingView
                    style={styles.container}
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                >
                    <View style={styles.card}>
                        {/* Logo */}
                        <View style={styles.logoWrap}>
                            <View style={styles.logoGlow} />
                            <View style={styles.logoBox}>
                                <MaterialCommunityIcons name="party-popper" size={30} color="#FFD166" />
                            </View>
                        </View>

                        {/* Title */}
                        <Text style={styles.title}>EventHub</Text>
                        <Text style={styles.subtitle}>Découvrez les meilleurs événements</Text>

                        {/* Inputs */}
                        <AuthTextField
                            label="EMAIL"
                            placeholder="votre@email.com"
                            value={email}
                            onChangeText={setEmail}
                            leftIcon={<MaterialIcons name="email" size={18} color={theme.colors.textMuted} />}
                        />

                        <AuthTextField
                            label="MOT DE PASSE"
                            placeholder="••••••••"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            leftIcon={<MaterialIcons name="lock" size={18} color="#FFD166" />}
                        />

                        {/* Forgot */}
                        <Pressable onPress={() => { }} style={styles.forgotWrap}>
                            <Text style={styles.forgot}>Mot de passe oublié ?</Text>
                        </Pressable>

                        {/* Error */}
                        <AuthAlert message={errorMsg} />

                        {/* Primary button */}
                        <AuthButton
                            title={loading ? "Connexion..." : "Se connecter  →"}
                            onPress={async () => {
                                setErrorMsg("");
                                setLoading(true);
                                try {
                                await signIn(email.trim(), password);

                                // ✅ REDIRECTION ICI
                                router.replace("/(tabs)");

                                } catch (e: any) {
                                setErrorMsg(e?.message || "Erreur de connexion");
                                } finally {
                                setLoading(false);
                                }
                            }}
                            style={{ marginTop: 18 }}
                            />

                        {/* Divider */}
                        <View style={styles.dividerRow}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerText}>OU</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        {/* Outline button */}
                        <AuthButton
                            title="Créer un compte"
                            variant="outline"
                            onPress={() => router.navigate("/(auth)/register")}
                        />
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    bg: { flex: 1 },
    safe: { flex: 1 },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: "center",
    },
    card: {
        paddingHorizontal: 18,
        paddingTop: 26,
        paddingBottom: 22,
    },

    logoWrap: { alignItems: "center", marginBottom: 12 },
    logoGlow: {
        position: "absolute",
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: theme.colors.primarySoft,
        opacity: 0.9,
    },
    logoBox: {
        width: 64,
        height: 64,
        borderRadius: 18,
        backgroundColor: "rgba(255,255,255,0.08)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.10)",
        alignItems: "center",
        justifyContent: "center",
    },

    title: {
        color: theme.colors.text,
        fontSize: 34,
        fontWeight: "900",
        textAlign: "center",
        marginTop: 8,
    },
    subtitle: {
        color: theme.colors.textMuted,
        fontSize: 13,
        textAlign: "center",
        marginTop: 6,
        marginBottom: 18,
    },

    forgotWrap: { alignItems: "flex-end", marginTop: 10 },
    forgot: {
        color: theme.colors.link,
        fontSize: 13,
        fontWeight: "600",
    },

    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 18,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: "rgba(255,255,255,0.12)",
    },
    dividerText: {
        color: theme.colors.textMuted,
        paddingHorizontal: 10,
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
    },
});
