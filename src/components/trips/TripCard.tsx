import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Trip } from "@/data/mockTrips";

export type TripsColors = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  pale: string;
};

export function TripCard({
  trip,
  colors,
  onPress,
}: {
  trip: Trip;
  colors: TripsColors;
  onPress: () => void;
}) {
  const isUpcoming = trip.status === "Upcoming";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.92 : isUpcoming ? 1 : 0.88,
        },
      ]}
    >
      <Image source={trip.image} style={styles.image} contentFit="cover" />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={[styles.destination, { color: colors.accent }]} numberOfLines={1}>
            {trip.destination}
          </Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: isUpcoming ? colors.pale : colors.background },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                { color: isUpcoming ? colors.accent : colors.muted },
              ]}
            >
              {trip.status}
            </Text>
          </View>
        </View>
        <Text style={[styles.title, { color: colors.ink }]} numberOfLines={1}>
          {trip.title}
        </Text>
        <Text style={[styles.dates, { color: colors.muted }]}>{trip.dates}</Text>
        <Text style={[styles.description, { color: colors.muted }]} numberOfLines={2}>
          {trip.description}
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
  destination: {
    flex: 1,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.4,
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
  title: {
    fontSize: 17,
    fontWeight: "700",
  },
  dates: {
    fontSize: 13,
    fontWeight: "600",
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
  },
});
