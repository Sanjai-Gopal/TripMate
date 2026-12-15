import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TripCard, type TripsColors } from "@/components/trips/TripCard";
import { useThemeMode } from "@/context/theme-mode";
import { mockTrips } from "@/data/mockTrips";

const theme: Record<"light" | "dark", TripsColors> = {
  light: {
    background: "#F7F8F5",
    surface: "#FFFFFF",
    ink: "#18302E",
    muted: "#687B76",
    border: "#E3EAE5",
    accent: "#157367",
    pale: "#EAF4EF",
  },
  dark: {
    background: "#111D1B",
    surface: "#1C2B28",
    ink: "#F5F8F3",
    muted: "#A9BAB3",
    border: "#344640",
    accent: "#8ED5BD",
    pale: "#294139",
  },
};

export default function TripsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorMode } = useThemeMode();
  const colors = theme[colorMode];

  const [trips, setTrips] = useState(mockTrips);

  const upcomingTrips = useMemo(
    () => trips.filter((trip) => trip.status === "Upcoming"),
    [trips],
  );
  const pastTrips = useMemo(
    () => trips.filter((trip) => trip.status === "Completed"),
    [trips],
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: Math.max(insets.top + 16, 28),
            paddingBottom: Math.max(insets.bottom + 28, 36),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View style={styles.headerText}>
            <Text style={[styles.heading, { color: colors.ink }]}>My Trips</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Keep track of your upcoming itineraries and past journeys.
            </Text>
          </View>
          <Pressable
            onPress={() => setTrips((prev) => (prev.length > 0 ? [] : mockTrips))}
            style={({ pressed }) => [
              styles.toggleButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Text style={[styles.toggleText, { color: colors.muted }]}>
              {trips.length > 0 ? "Clear" : "Restore"}
            </Text>
          </Pressable>
        </View>

        {trips.length === 0 ? (
          <View
            style={[
              styles.emptyBox,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={[styles.emptyIcon, { backgroundColor: colors.pale }]}>
              <Text style={[styles.emptyIconText, { color: colors.accent }]}>
                ✈
              </Text>
            </View>
            <Text style={[styles.emptyTitle, { color: colors.ink }]}>
              No trips planned yet
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
              Explore destinations and save your favorite spots to start
              planning your next trip.
            </Text>
            <Pressable
              onPress={() => router.push("/explore")}
              style={[styles.ctaButton, { backgroundColor: colors.accent }]}
            >
              <Text style={styles.ctaText}>Explore Destinations</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.ink }]}>
                  Upcoming Trips
                </Text>
                <Text style={[styles.countText, { color: colors.accent }]}>
                  {upcomingTrips.length}
                </Text>
              </View>
              <View style={styles.stack}>
                {upcomingTrips.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    colors={colors}
                    onPress={() => router.push("/explore")}
                  />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.ink }]}>
                  Past Trips
                </Text>
                <Text style={[styles.countText, { color: colors.muted }]}>
                  {pastTrips.length}
                </Text>
              </View>
              <View style={styles.stack}>
                {pastTrips.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    colors={colors}
                    onPress={() => router.push("/explore")}
                  />
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    width: "100%",
    maxWidth: 860,
    alignSelf: "center",
    paddingHorizontal: 20,
    gap: 24,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  headerText: {
    flex: 1,
    gap: 6,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  toggleButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 4,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  countText: {
    fontSize: 13,
    fontWeight: "700",
  },
  stack: {
    gap: 14,
  },
  emptyBox: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 28,
    alignItems: "center",
    gap: 10,
    marginTop: 12,
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyIconText: {
    fontSize: 22,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 340,
  },
  ctaButton: {
    marginTop: 8,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
