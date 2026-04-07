import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  TextInput,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import * as eventService from "@/services/eventService";

export default function EventsListScreen() {
  const router = useRouter();

  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await eventService.getEvents();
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
        <ActivityIndicator size="large" color="#6B4EFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bonjour 👋</Text>
          <Text style={styles.title}>Événements à venir</Text>
        </View>
        <Pressable
          style={styles.addBtnContainer}
          onPress={() => router.push("/(tabs)/event-form")}
        >
          <Ionicons name="add-circle" size={40} color="#6B4EFF" />
        </Pressable>
      </View>

      {/* Events List */}
      {events.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: "white", marginTop: 20 }}>Aucun événement trouvé</Text>
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            const isPurple = index % 2 !== 0;
            const gradientColors: readonly [string, string, ...string[]] = isPurple ? ["#8B5CF6", "#6D28D9"] : ["#F472B6", "#F97316"];

            return (
              <Pressable
                style={styles.cardContainer}
                onPress={() => router.push(`/(tabs)/event-details?id=${item.id}`)}
              >
                {/* Top Gradient Section */}
                <LinearGradient colors={gradientColors} style={styles.cardTop}>
                  <Ionicons 
                    name={isPurple ? "calendar-outline" : "star-outline"} 
                    size={60} 
                    color="rgba(0,0,0,0.4)" 
                    style={styles.centerIcon} 
                  />
                </LinearGradient>

                {/* Bottom Details Section */}
                <View style={styles.cardBottom}>
                  <Text style={styles.eventTitle}>{item.title}</Text>
                  
                  <View style={styles.row}>
                    <Ionicons name="calendar" size={14} color="#9CA3AF" />
                    <Text style={styles.rowText}>{item.event_date?.substring(0, 10)}</Text>
                  </View>

                  <View style={styles.row}>
                    <Ionicons name="location" size={14} color="#EF4444" />
                    <Text style={styles.rowText}>{item.location}</Text>
                  </View>
                </View>
              </Pressable>
            );
          }}
        />
      )}
    </View>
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
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greeting: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 4,
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  addBtnContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  cardContainer: {
    backgroundColor: "#1A2235",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
  },
  cardTop: {
    height: 120,
    justifyContent: "center",
    alignItems: "center",
  },
  centerIcon: {
    opacity: 0.9,
  },
  cardBottom: {
    padding: 15,
  },
  eventTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  rowText: {
    color: "#9CA3AF",
    marginLeft: 8,
    fontSize: 13,
  },
});