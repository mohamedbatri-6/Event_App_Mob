import { supabase } from "@/data/supabaseClient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import theme from "@/constants/theme";
import {
  createEvent,
  getEventById,
  updateEvent,
} from "@/services/eventService";

export default function EventFormScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const isEditMode = typeof id === "string" && id.length > 0;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const loadEvent = useCallback(async () => {
    if (!isEditMode || typeof id !== "string") return;

    try {
      const event = await getEventById(id);
      setTitle(event.title);
      setDescription(event.description ?? "");
      setLocation(event.location ?? "");
      setDate(event.event_date);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Chargement impossible.";
      Alert.alert("Erreur", message);
    }
  }, [id, isEditMode]);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  const handleSubmit = async () => {
    try {
      const session = await supabase.auth.getSession();
      const userId = session.data.session?.user.id;

      if (!userId) {
        Alert.alert("Erreur", "Utilisateur non connecte.");
        return;
      }

      const payload = {
        title,
        description,
        location,
        event_date: date,
        created_by: userId,
      };

      if (isEditMode && typeof id === "string") {
        await updateEvent(id, payload);
        Alert.alert("Succes", "Evenement modifie.");
      } else {
        await createEvent(payload);
        Alert.alert("Succes", "Evenement cree.");
      }

      router.replace("/(tabs)/my-events");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Operation impossible.";
      console.log("EVENT_FORM_ERROR:", message);
      Alert.alert("Erreur", message);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.backBtn}
        onPress={() => router.replace("/(tabs)/my-events")}
      >
        <Text style={styles.backText}>{"\u2190 Retour"}</Text>
      </Pressable>

      <Text style={styles.title}>
        {isEditMode ? "Modifier un evenement" : "Creer un evenement"}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Titre"
        placeholderTextColor="#aaa"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Description"
        placeholderTextColor="#aaa"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        placeholder="Lieu"
        placeholderTextColor="#aaa"
        value={location}
        onChangeText={setLocation}
      />

      <TextInput
        style={styles.input}
        placeholder="Date (2026-06-15)"
        placeholderTextColor="#aaa"
        value={date}
        onChangeText={setDate}
      />

      <Pressable style={styles.btn} onPress={handleSubmit}>
        <Text style={{ color: "white" }}>
          {isEditMode ? "Enregistrer" : "Creer"}
        </Text>
      </Pressable>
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
    fontSize: 22,
    marginBottom: 20,
  },

  backBtn: {
    marginBottom: 20,
    alignSelf: "flex-start",
  },

  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#111C2E",
    color: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },

  btn: {
    backgroundColor: theme.colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
});
