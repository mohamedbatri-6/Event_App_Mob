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
    // Variables pour mémoriser l'email et le nom de la personne
    const [email, setEmail] = useState<string | null>(null);
    const [name, setName] = useState<string>("Mohamed Batri");
    // Variables pour compter ses créations et participations
    const [createdCount, setCreatedCount] = useState(0);
    const [registeredCount, setRegisteredCount] = useState(0);
    // Variable pour dire si on doit afficher le petit cercle de chargement
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    // Fonction qui contacte Supabase pour récupérer toutes les informations du compte
    async function loadData() {
        setLoading(true);

        // 1. Demande qui est connecté en ce moment
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return; // S'il n'y a personne, on arrête tout

        // 2. Récupère son email et son nom depuis ce qu'on trouve
        setEmail(user.email || null);
        if (user.user_metadata?.full_name) {
            setName(user.user_metadata.full_name);
        }

        // 3. Compte combien d'événements ont la signature (created_by) de cette personne
        const { count: created } = await supabase
            .from("events")
            .select("*", { count: "exact", head: true })
            .eq("created_by", user.id);

        // 4. Compte pour combien d'événements cette même personne est inscrite
        const { count: registered } = await supabase
            .from("registrations")
            .select("*", { count: "exact", head: true })
            .eq("user_id", user.id);

        // 5. Enregistre les chiffres pour les afficher
        setCreatedCount(created || 0);
        setRegisteredCount(registered || 0);

        setLoading(false); // Le chargement est terminé
    }

    // Fonction appelée quand on veut se déconnecter
    async function handleLogout() {
        // Dis à Supabase de fermer la session
        const { error } = await supabase.auth.signOut();

        if (error) {
            Alert.alert("Erreur", error.message);
            return;
        }

        // Renvoie l'utilisateur vers la page de Connexion
        router.replace("/login");
    }

    // Ce code s'exécute automatiquement une fois dès que la page est ouverte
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