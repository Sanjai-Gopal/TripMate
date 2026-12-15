import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Place } from "@/features/places/mockPlaces";

export type SavedColors = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  pale: string;
};

export function SavedPlaceCard({
  place,
  colors,
  onRemove,
  onPress,
}: {
  place: Place;
  colors: SavedColors;
  onRemove: () => void;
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
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <Image source={place.image} style={styles.image} contentFit="cover" />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={[styles.badge, { backgroundColor: colors.pale }]}>
            <Text style={[styles.badgeText, { color: colors.accent }]}>
              {place.category}
            </Text>
          </View>
          <Pressable
            onPress={onRemove}
            accessibilityLabel={`Remove ${place.name} from saved places`}
            hitSlop={8}
            style={({ pressed }) => [
              styles.removeButton,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text style={[styles.removeText, { color: colors.accent }]}>
              ♥ Saved · Remove
            </Text>
          </Pressable>
        </View>
        <Text style={[styles.name, { color: colors.ink }]} numberOfLines={1}>
          {place.name}
        </Text>
        <Text style={[styles.location, { color: colors.muted }]} numberOfLines={1}>
          {place.location}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 140,
  },
  body: {
    padding: 14,
    gap: 6,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
  },
  removeButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  removeText: {
    fontSize: 11,
    fontWeight: "600",
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
  },
  location: {
    fontSize: 13,
  },
});
