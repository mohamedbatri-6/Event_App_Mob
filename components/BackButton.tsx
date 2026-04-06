import { Href, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type BackButtonProps = {
  fallbackHref?: Href;
  label?: string;
};

export default function BackButton({
  fallbackHref = "/(tabs)",
  label = "Retour",
}: BackButtonProps) {
  const router = useRouter();

  const handlePress = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace(fallbackHref);
  };

  return (
    <Pressable style={styles.btn} onPress={handlePress}>
      <Text style={styles.text}>{`\u2190 ${label}`}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
