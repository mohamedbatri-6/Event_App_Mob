import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      
      {/* Tabs visibles */}
      <Tabs.Screen name="index" options={{ title: "Events" }} />
      <Tabs.Screen name="my-events" options={{ title: "Mes Events" }} />

      {/* Screens cachés */}
      <Tabs.Screen name="event-details" options={{ href: null }} />
      <Tabs.Screen name="event-form" options={{ href: null }} />
      <Tabs.Screen name="explore" options={{ href: null }} />

    </Tabs>
  );
}