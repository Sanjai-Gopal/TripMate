import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Destination } from "@/data/mockDestinations";

export type HomeColors = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  pale: string;
};

export function DestinationCard({
  destination,
  colors,
  onPress,
}: {
  destination: Destination;
  colors: HomeColors;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <Image source={destination.image} style={styles.image} contentFit="cover" />
      <View style={styles.body}>
        <View style={[styles.tag, { backgroundColor: colors.pale }]}>
          <Text style={[styles.tagText, { color: colors.accent }]}>
            {destination.tag}
          </Text>
        </View>
        <Text style={[styles.name, { color: colors.ink }]} numberOfLines={1}>
          {destination.name}
        </Text>
        <Text style={[styles.location, { color: colors.muted }]} numberOfLines={1}>
          {destination.location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 220,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 124,
  },
  body: {
    padding: 12,
    gap: 6,
  },
  tag: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 11,
    fontWeight: "600",
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
  },
  location: {
    fontSize: 13,
  },
});
