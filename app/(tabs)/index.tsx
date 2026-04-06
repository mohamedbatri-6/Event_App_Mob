import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import theme from "@/constants/theme";
import * as eventService from "@/services/eventService";

export default function EventsListScreen() {
  const router = useRouter();

  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEvents = async () => {
    try {
      setLoading(true);

      const data = await eventService.getEvents();

      console.log("EVENTS:", data); // 🔥 DEBUG IMPORTANT

      setEvents(data || []);
    } catch (e) {
      console.log("ERROR:", e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.addBtn}
        onPress={() => router.push("/(tabs)/event-form")}
      >
        <Text style={{ color: "white" }}>+ Ajouter événement</Text>
      </Pressable>

      {events.length === 0 ? (
        <Text style={{ color: "white", marginTop: 20 }}>
          Aucun événement trouvé
        </Text>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Pressable
              style={styles.card}
              onPress={() =>
                router.push(`/(tabs)/event-details?id=${item.id}`)
              }
            >
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{item.event_date}</Text>
            </Pressable>
          )}
        />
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

  addBtn: {
    backgroundColor: theme.colors.primary,
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#111C2E",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  title: {
    color: "white",
    fontWeight: "bold",
  },

  date: {
    color: "#aaa",
    marginTop: 5,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});