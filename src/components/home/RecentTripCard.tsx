import { Pressable, StyleSheet, Text, View } from "react-native";
import type { RecentTrip } from "@/data/mockDestinations";
import type { HomeColors } from "./DestinationCard";

export function RecentTripCard({
  trip,
  colors,
  onPress,
}: {
  trip: RecentTrip;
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
      <View style={styles.topRow}>
        <Text style={[styles.title, { color: colors.ink }]} numberOfLines={1}>
          {trip.title}
        </Text>
        <View style={[styles.badge, { backgroundColor: colors.pale }]}>
          <Text style={[styles.badgeText, { color: colors.accent }]}>
            {trip.status}
          </Text>
        </View>
      </View>
      <Text style={[styles.meta, { color: colors.muted }]} numberOfLines={1}>
        {trip.destination} · {trip.dates}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    gap: 6,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
  },
  meta: {
    fontSize: 13,
  },
});
