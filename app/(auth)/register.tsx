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
import BackButton from "@/components/BackButton";
import AuthTextField from "@/components/AuthTextField";
import theme from "@/constants/theme";
import { signUp } from "@/services/authService";

export default function RegisterScreen() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const bgColors = [theme.colors.bgTop, theme.colors.bgMid, theme.colors.bgBottom] as const;

    return (
        <LinearGradient colors={bgColors} style={styles.bg}>
            <SafeAreaView style={styles.safe}>
                <KeyboardAvoidingView
                    style={styles.container}
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                >
                    <View style={styles.card}>
                        <BackButton fallbackHref="/(auth)/login" />
                        {/* Logo */}
                        <View style={styles.logoWrap}>
                            <View style={styles.logoGlow} />
                            <View style={styles.logoBox}>
                                <MaterialCommunityIcons name="party-popper" size={30} color="#FFD166" />
                            </View>
                        </View>

                        {/* Title */}
                        <Text style={styles.title}>Créer un compte</Text>
                        <Text style={styles.subtitle}>Rejoignez EventHub en quelques secondes</Text>

                        {/* Inputs */}
                        <AuthTextField
                            label="EMAIL"
                            placeholder="votre@email.com"
                            value={email}
                            onChangeText={(v) => setEmail(v)}
                            leftIcon={<MaterialIcons name="email" size={18} color={theme.colors.textMuted} />}
                        />

                        <AuthTextField
                            label="MOT DE PASSE"
                            placeholder="••••••••"
                            value={password}
                            onChangeText={(v) => setPassword(v)}
                            secureTextEntry
                            leftIcon={<MaterialIcons name="lock" size={18} color="#FFD166" />}
                        />

                        <AuthTextField
                            label="CONFIRMER"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChangeText={(v) => setConfirmPassword(v)}
                            secureTextEntry
                            leftIcon={<MaterialIcons name="lock" size={18} color="#FFD166" />}
                        />

                        {/* Error / Success */}
                        <AuthAlert message={errorMsg} />
                        {successMsg ? (
                            <Text style={styles.successText}>{successMsg}</Text>
                        ) : null}

                        {/* Button */}
                        <AuthButton
                            title={loading ? "Création..." : "Créer un compte  →"}
                            onPress={async () => {
                                setErrorMsg("");
                                setSuccessMsg("");

                                const cleanEmail = email.trim();

                                if (!cleanEmail) {
                                    setErrorMsg("Email obligatoire.");
                                    return;
                                }
                                if (password.length < 6) {
                                    setErrorMsg("Le mot de passe doit contenir au moins 6 caractères.");
                                    return;
                                }
                                if (password !== confirmPassword) {
                                    setErrorMsg("Les mots de passe ne correspondent pas.");
                                    return;
                                }

                                setLoading(true);
                                try {
                                    await signUp(cleanEmail, password);

                                    setSuccessMsg("Compte créé. Tu peux te connecter.");
                                    // Option: retour auto vers login
                                    setTimeout(() => router.replace("/(auth)/login"), 700);
                                } catch (e: any) {
                                    setErrorMsg(e?.message || "Erreur lors de l'inscription");
                                } finally {
                                    setLoading(false);
                                }
                            }}
                            style={{ marginTop: 18 }}
                        />

                        <Pressable onPress={() => router.replace("/(auth)/login")} style={styles.backWrap}>
                            <Text style={styles.backText}>Déjà un compte ? Se connecter</Text>
                        </Pressable>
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
        fontSize: 28,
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

    successText: {
        marginTop: 10,
        color: theme.colors.textMuted,
        textAlign: "center",
        fontWeight: "600",
        fontSize: 13,
    },

    backWrap: { alignItems: "center", marginTop: 16 },
    backText: {
        color: theme.colors.textMuted,
        fontSize: 13,
        fontWeight: "600",
    },
});
