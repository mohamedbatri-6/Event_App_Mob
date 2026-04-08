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
  // Récupère l'ID depuis les paramètres si on est en mode "modification"
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  // Vérifie si un ID existe pour savoir si on modifie ou si on crée un événement
  const isEditMode = typeof id === "string" && id.length > 0;

  // Variables pour stocker les textes tapés par l'utilisateur
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  
  // Variables pour gérer la date et le sélecteur
  const [date, setDate] = useState<Date>(new Date());
  const [mode, setMode] = useState<"date" | "time" | "datetime">("date");
  const [showPicker, setShowPicker] = useState(false);

  // Fonction pour charger les informations de l'événement si on est en "modification"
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
      const message = error instanceof Error ? error.message : "Chargement impossible.";
      Alert.alert("Erreur", message);
    }
  }, [id, isEditMode]);

  // Se lance tout seul à l'ouverture de la page pour charger les données
  useEffect(() => {
    loadEvent();
  }, [loadEvent]);

  // Fonction appelée quand l'utilisateur choisit une date dans le petit calendrier
  const onDateChange = (event: any, selectedDate?: Date) => {
    // Si l'utilisateur annule et ferme
    if (event.type === "dismissed") {
      setShowPicker(false);
      return;
    }
    
    if (selectedDate) {
      setDate(selectedDate);
      
      // Android a besoin de deux étapes: d'abord la date, puis l'heure
      if (Platform.OS === "android") {
        if (mode === "date") {
          setShowPicker(false);
          setMode("time"); // Prépare à demander l'heure
          setTimeout(() => setShowPicker(true), 50); // Ouvre le choix de l'heure
        } else {
          setShowPicker(false);
          setMode("date"); // Remet à zero
        }
      } else {
        // iPhone (iOS) fait tout d'un coup
        setShowPicker(false);
      }
    }
  };

  // Montre le sélecteur à l'écran
  const showDatepicker = () => {
    setMode(Platform.OS === "android" ? "date" : "datetime");
    setShowPicker(true);
  };

  // Fonction finale pour Sauvegarder dans la base de données
  const handleSubmit = async () => {
    try {
      // 1. Regarder qui est connecté
      const session = await supabase.auth.getSession();
      const userId = session.data.session?.user.id;

      if (!userId) {
        Alert.alert("Erreur", "Utilisateur non connecté.");
        return;
      }

      // 2. Préparer les données à envoyer
      const payload = {
        title,
        description,
        location,
        event_date: date.toISOString(), // Transforme la date au bon format backend
        created_by: userId,
      };

      // 3. Envoyer soit une modification, soit une création
      if (isEditMode && typeof id === "string") {
        await updateEvent(id, payload);
        Alert.alert("Succès", "Événement modifié.");
      } else {
        await createEvent(payload);
        Alert.alert("Succès", "Événement créé.");
      }

      // Retourner à la liste une fois fini
      router.replace("/(tabs)/my-events");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Opération impossible.";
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
