import { supabase } from "@/data/supabaseClient";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
    const [email, setEmail] = useState<string | null>(null);
    const [name, setName] = useState<string>("Mohamed Batri");
    const [createdCount, setCreatedCount] = useState(0);
    const [registeredCount, setRegisteredCount] = useState(0);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    async function loadData() {
        setLoading(true);

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) return;

        setEmail(user.email || null);
        // Name can be fetched from user metadata if you have it configured.
        if (user.user_metadata?.full_name) {
            setName(user.user_metadata.full_name);
        }

        const { count: created } = await supabase
            .from("events")
            .select("*", { count: "exact", head: true })
            .eq("created_by", user.id);

        const { count: registered } = await supabase
            .from("registrations")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id);

        setCreatedCount(created || 0);
        setRegisteredCount(registered || 0);

        setLoading(false);
    }

    async function handleLogout() {
        const { error } = await supabase.auth.signOut();

        if (error) {
            Alert.alert("Erreur", error.message);
            return;
        }

        router.replace("/login");
    }

    useEffect(() => {
        loadData();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#6B4EFF" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
            {/* Avatar Section */}
            <View style={styles.avatarContainer}>
                <LinearGradient
                    colors={["#a18cd1", "#fbc2eb"]}
                    style={styles.avatarGradient}
                >
                    <Ionicons name="person" size={50} color="#1A2235" />
                </LinearGradient>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.email}>{email}</Text>
            </View>

            {/* User Real Stats mapping */}
            <View style={styles.menuContainer}>
                <View style={styles.menuItem}>
                    <View style={styles.menuItemLeft}>
                        <Ionicons name="mail" size={20} color="#38BDF8" style={styles.menuIcon} />
                        <Text style={styles.menuItemText}>{email}</Text>
                    </View>
                </View>

                <View style={styles.menuItem}>
                    <View style={styles.menuItemLeft}>
                        <Ionicons name="add-circle" size={20} color="#FBBF24" style={styles.menuIcon} />
                        <Text style={styles.menuItemText}>Événements créés : {createdCount}</Text>
                    </View>
                </View>

                <View style={styles.menuItem}>
                    <View style={styles.menuItemLeft}>
                        <Ionicons name="ticket" size={20} color="#FCD34D" style={styles.menuIcon} />
                        <Text style={styles.menuItemText}>Inscriptions : {registeredCount}</Text>
                    </View>
                </View>
            </View>

            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutBtnText}>Se déconnecter</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B1221",
        paddingHorizontal: 20,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0B1221",
    },
    avatarContainer: {
        alignItems: "center",
        marginTop: 60,
        marginBottom: 30,
    },
    avatarGradient: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    name: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 5,
    },
    email: {
        color: "#6B7280",
        fontSize: 14,
    },
    menuContainer: {
        backgroundColor: "transparent",
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#1A2235",
        padding: 18,
        borderRadius: 12,
        marginBottom: 12,
    },
    menuItemLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    menuIcon: {
        marginRight: 15,
    },
    menuItemText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
    },
    logoutBtn: {
        marginTop: 20,
        padding: 16,
        borderWidth: 1.5,
        borderColor: "#EF4444",
        borderRadius: 12,
        alignItems: "center",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
    },
    logoutBtnText: {
        color: "#EF4444",
        fontWeight: "bold",
        fontSize: 16,
    },
});