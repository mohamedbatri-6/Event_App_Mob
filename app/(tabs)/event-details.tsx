import BackButton from "@/components/BackButton";
import { supabase } from "@/data/supabaseClient";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import {
  cancelRegistration,
  EventItem,
  getEventById,
  isUserRegistered,
  registerToEvent,
} from "@/services/eventService";

export default function EventDetailsScreen() {
  const { id } = useLocalSearchParams();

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
      Alert.alert("Erreur", "Utilisateur non connecte.");
      return;
    }

    try {
      await registerToEvent(userId, id);
      setRegistered(true);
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

  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.event_date}</Text>
      <Text style={styles.desc}>{event.description}</Text>

      {registered ? (
        <Pressable style={styles.cancelBtn} onPress={handleCancelRegistration}>
          <Text style={styles.btnText}>{"Annuler l'inscription"}</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.registerBtn} onPress={handleRegister}>
          <Text style={styles.btnText}>{"S'inscrire"}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#08111F",
    padding: 20,
    paddingTop: 60,
  },

  title: {
    color: "white",
    fontSize: 24,
    marginBottom: 10,
  },

  date: {
    color: "#aaa",
    marginVertical: 10,
  },

  desc: {
    color: "#ccc",
    marginBottom: 20,
  },

  registerBtn: {
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },

  cancelBtn: {
    backgroundColor: "#EF4444",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },

  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
