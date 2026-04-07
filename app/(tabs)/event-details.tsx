import { supabase } from "@/data/supabaseClient";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import {
  cancelRegistration,
  EventItem,
  getEventById,
  isUserRegistered,
  registerToEvent,
} from "@/services/eventService";

import {
  requestNotificationPermission,
  sendLocalNotification,
} from "@/lib/notifications";

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [event, setEvent] = useState<EventItem | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [registered, setRegistered] = useState(false);

  const load = useCallback(async () => {
    try {
      if (!id || typeof id !== "string") return;

      const session = await supabase.auth.getSession();
      const uid = session.data.session?.user.id;
      setUserId(uid || null);

      const data = await getEventById(id);
      setEvent(data);

      if (uid) {
        const isReg = await isUserRegistered(uid, id);
        setRegistered(isReg);
      }
    } catch (e) {
      console.log("LOAD ERROR:", e);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const handleRegister = async () => {
    if (!userId || typeof id !== "string") {
      Alert.alert("Erreur", "Utilisateur non connecté.");
      return;
    }

    try {
      await registerToEvent(userId, id);
      setRegistered(true);

      const granted = await requestNotificationPermission();

      if (granted && event) {
        await sendLocalNotification(
          "Inscription réussie 🎉",
          `Vous êtes inscrit à ${event.title}`
        );
      }

      Alert.alert("Succès", "Inscription réussie !");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Inscription impossible.";
      Alert.alert("Erreur", message);
    }
  };

  const handleCancelRegistration = async () => {
    if (!userId || typeof id !== "string") return;

    try {
      await cancelRegistration(userId, id);
      setRegistered(false);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Annulation impossible.";
      Alert.alert("Erreur", message);
    }
  };

  if (!event) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "white" }}>Chargement...</Text>
      </View>
    );
  }

  // Formatting strings for display
  const displayDate = event.event_date.substring(0, 10);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>
      {/* Title */}
      <Text style={styles.title}>{event.title}</Text>

      {/* Grid Stats */}
      <View style={styles.grid}>
        {/* Date */}
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Date</Text>
          <View style={styles.gridRow}>
            <Ionicons name="calendar" size={16} color="#F97316" />
            <Text style={styles.gridValue}>{displayDate}</Text>
          </View>
        </View>

        {/* Lieu */}
        <View style={styles.gridItem}>
          <Text style={styles.gridLabel}>Lieu</Text>
          <View style={styles.gridRow}>
            <Ionicons name="location" size={16} color="#EF4444" />
            <Text style={styles.gridValue}>{event.location}</Text>
          </View>
        </View>
      </View>

      {/* A Propos */}
      <Text style={styles.sectionTitle}>À propos</Text>
      <Text style={styles.desc}>
        {event.description || "Aucune description de l'événement."}
      </Text>

      {/* Action Button */}
      {registered ? (
        <Pressable style={styles.cancelBtn} onPress={handleCancelRegistration}>
          <Text style={styles.btnText}>Annuler l'inscription</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.registerBtn} onPress={handleRegister}>
          <Text style={styles.btnText}>S'inscrire</Text>
        </Pressable>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1221",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0B1221",
  },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  gridItem: {
    backgroundColor: "#1A2235",
    width: "48%",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  gridLabel: {
    color: "#6B7280",
    fontSize: 12,
    marginBottom: 8,
  },
  gridRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  gridValue: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
    marginLeft: 8,
  },
  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
  desc: {
    color: "#D1D5DB",
    lineHeight: 22,
    marginBottom: 20,
    fontSize: 15,
  },
  registerBtn: {
    backgroundColor: "#6B4EFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  cancelBtn: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#EF4444",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});