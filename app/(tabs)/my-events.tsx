import { supabase } from "@/data/supabaseClient";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import theme from "@/constants/theme";
import {
  deleteEvent,
  EventItem,
  getEventsByUser,
} from "@/services/eventService";

export default function MyEventsScreen() {
  const router = useRouter();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadEvents = async () => {
    try {
      setLoading(true);

      const session = await supabase.auth.getSession();
      const userId = session.data.session?.user.id;

      if (!userId) {
        setEvents([]);
        return;
      }

      const data = await getEventsByUser(userId);
      setEvents(data);
    } catch (e) {
      console.log("LOAD MY EVENTS ERROR:", e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  const handleDelete = (eventId: string) => {
    Alert.alert("Supprimer", "Confirmer la suppression ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          try {
            setDeletingId(eventId);
            await deleteEvent(eventId);
            await loadEvents();
          } catch (error) {
            const message =
              error instanceof Error ? error.message : "Suppression impossible.";
            console.log("DELETE EVENT ERROR:", message);
            Alert.alert("Erreur", message);
          } finally {
            setDeletingId(null);
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes evenements</Text>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDate}>{item.event_date}</Text>
            {!!item.description && (
              <Text style={styles.cardDescription}>{item.description}</Text>
            )}

            <View style={styles.actionsRow}>
              <Pressable
                style={styles.editBtn}
                onPress={() => router.push(`/(tabs)/event-form?id=${item.id}`)}
              >
                <Text style={styles.actionText}>Modifier</Text>
              </Pressable>

              <Pressable
                style={styles.deleteBtn}
                disabled={deletingId === item.id}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.actionText}>
                  {deletingId === item.id ? "Suppression..." : "Supprimer"}
                </Text>
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aucun evenement cree</Text>
        }
      />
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

  card: {
    backgroundColor: "#111C2E",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardTitle: {
    color: "white",
    fontWeight: "bold",
  },

  cardDate: {
    color: "#aaa",
    marginTop: 5,
  },

  cardDescription: {
    color: "#D1D5DB",
    marginTop: 10,
  },

  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  editBtn: {
    flex: 1,
    backgroundColor: "#3B82F6",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  deleteBtn: {
    flex: 1,
    backgroundColor: "#B91C1C",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  actionText: {
    color: "white",
    fontWeight: "bold",
  },

  emptyText: {
    color: "white",
    marginTop: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
