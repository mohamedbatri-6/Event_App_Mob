import { supabase } from "@/data/supabaseClient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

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
  
  // Date time state
  const [date, setDate] = useState<Date>(new Date());
  const [mode, setMode] = useState<"date" | "time" | "datetime">("date");
  const [showPicker, setShowPicker] = useState(false);

  const loadEvent = useCallback(async () => {
    if (!isEditMode || typeof id !== "string") return;

    try {
      const event = await getEventById(id);
      setTitle(event.title);
      setDescription(event.description ?? "");
      setLocation(event.location ?? "");
      if (event.event_date) {
        setDate(new Date(event.event_date));
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Chargement impossible.";
      Alert.alert("Erreur", message);
    }
  }, [id, isEditMode]);

  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  const onDateChange = (event: any, selectedDate?: Date) => {
    if (event.type === "dismissed") {
      setShowPicker(false);
      return;
    }
    
    if (selectedDate) {
      setDate(selectedDate);
      
      if (Platform.OS === "android") {
        if (mode === "date") {
          setShowPicker(false);
          setMode("time");
          setTimeout(() => setShowPicker(true), 50);
        } else {
          setShowPicker(false);
          setMode("date");
        }
      } else {
        setShowPicker(false);
      }
    }
  };

  const showDatepicker = () => {
    setMode(Platform.OS === "android" ? "date" : "datetime");
    setShowPicker(true);
  };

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
        event_date: date.toISOString(),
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
    <View style={styles.mainContainer}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          {isEditMode ? "Modifier l'événement" : "Nouvel événement"}
        </Text>

        {/* Input: Titre */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>TITRE</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Nom de l'événement"
              placeholderTextColor="#6B7280"
              value={title}
              onChangeText={setTitle}
            />
          </View>
        </View>

        {/* Input: Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>DESCRIPTION</Text>
          <View style={styles.textareaWrapper}>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Décrivez votre événement..."
              placeholderTextColor="#6B7280"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Input: Date/Time */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>DATE ET HEURE</Text>
          <Pressable style={styles.inputWrapper} onPress={showDatepicker}>
            <Ionicons name="calendar" size={18} color="#EF4444" style={styles.inputIcon} />
            <Text style={[styles.input, { lineHeight: Platform.OS === 'ios' ? 0 : 20, paddingTop: 15 }]}>
              {date ? date.toLocaleString('fr-FR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute:'2-digit'
              }) : "Sélectionner la date et l'heure"}
            </Text>
          </Pressable>
        </View>

        {showPicker && (
          <DateTimePicker
            value={date}
            mode={mode as any}
            is24Hour={true}
            display="default"
            onChange={onDateChange}
          />
        )}

        {/* Input: Lieu */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>LIEU</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="location" size={18} color="#EF4444" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Adresse de l'événement"
              placeholderTextColor="#6B7280"
              value={location}
              onChangeText={setLocation}
            />
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button Container */}
      <View style={styles.bottomBar}>
        <Pressable onPress={handleSubmit}>
          <Text style={styles.bottomBarText}>
            {isEditMode ? "MODIFIER L'ÉVÉNEMENT" : "CRÉATION D'ÉVÉNEMENT"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: "#0B1221",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: "#E2E8F0",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
    letterSpacing: 1,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A2235",
    borderRadius: 12,
    paddingHorizontal: 15,
    minHeight: 55,
  },
  textareaWrapper: {
    backgroundColor: "#1A2235",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingTop: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 15,
  },
  textarea: {
    height: 100,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#0B1221",
    borderTopWidth: 1,
    borderTopColor: "#1F2937",
    paddingVertical: 20,
    paddingBottom: 30,
    alignItems: "center",
  },
  bottomBarText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
    letterSpacing: 1,
  },
});
