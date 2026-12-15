import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  DestinationCard,
  type HomeColors,
} from "@/components/home/DestinationCard";
import { QuickActions } from "@/components/home/QuickActions";
import { RecentTripCard } from "@/components/home/RecentTripCard";
import { useThemeMode } from "@/context/theme-mode";
import { mockDestinations, mockRecentTrips } from "@/data/mockDestinations";

const theme: Record<"light" | "dark", HomeColors> = {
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

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorMode } = useThemeMode();
  const colors = theme[colorMode];

  const [query, setQuery] = useState("");
  const [trips, setTrips] = useState(mockRecentTrips);

  const filteredDestinations = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return mockDestinations;
    return mockDestinations.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.location.toLowerCase().includes(trimmed) ||
        item.tag.toLowerCase().includes(trimmed),
    );
  }, [query]);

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
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={[styles.brandPill, { backgroundColor: colors.pale }]}>
              <Text style={[styles.brandText, { color: colors.accent }]}>
                TripMate
              </Text>
            </View>
            <Pressable
              onPress={() => router.push("/profile")}
              accessibilityLabel="Open profile"
              style={({ pressed }) => [
                styles.profileButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.profileText, { color: colors.ink }]}>
                Profile
              </Text>
            </Pressable>
          </View>
          <Text style={[styles.heading, { color: colors.ink }]}>
            Where do you want to go?
          </Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Discover curated spots, plan your next route, and keep your favorite
            places close.
          </Text>
        </View>

        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          {Platform.OS === "ios" ? (
            <SymbolView
              name="magnifyingglass"
              size={18}
              tintColor={colors.muted}
            />
          ) : (
            <Text style={[styles.searchIcon, { color: colors.muted }]}>🔍</Text>
          )}
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search destinations..."
            placeholderTextColor={colors.muted}
            style={[styles.searchInput, { color: colors.ink }]}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery("")} hitSlop={8}>
              <Text style={[styles.clearText, { color: colors.accent }]}>
                Clear
              </Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.ink }]}>
            Quick Actions
          </Text>
          <QuickActions
            colors={colors}
            onExplore={() => router.push("/explore")}
            onPlanTrip={() => router.push("/trips")}
            onSaved={() => router.push("/saved")}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.ink }]}>
              Popular Destinations
            </Text>
            <Pressable onPress={() => router.push("/explore")}>
              <Text style={[styles.linkText, { color: colors.accent }]}>
                See all
              </Text>
            </Pressable>
          </View>

          {filteredDestinations.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {filteredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  colors={colors}
                  onPress={() => router.push("/explore")}
                />
              ))}
            </ScrollView>
          ) : (
            <View
              style={[
                styles.emptyBox,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.emptyTitle, { color: colors.ink }]}>
                No matching destinations
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
                Try searching for another neighborhood or clear your search.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.ink }]}>
              Recent Trips
            </Text>
            <Pressable
              onPress={() =>
                setTrips((prev) => (prev.length > 0 ? [] : mockRecentTrips))
              }
            >
              <Text style={[styles.linkText, { color: colors.muted }]}>
                {trips.length > 0 ? "Clear" : "Restore"}
              </Text>
            </Pressable>
          </View>

          {trips.length > 0 ? (
            <View style={styles.stack}>
              {trips.map((trip) => (
                <RecentTripCard
                  key={trip.id}
                  trip={trip}
                  colors={colors}
                  onPress={() => router.push("/trips")}
                />
              ))}
            </View>
          ) : (
            <View
              style={[
                styles.emptyBox,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.emptyTitle, { color: colors.ink }]}>
                No recent trips yet
              </Text>
              <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
                Plan your first getaway to see your itinerary summaries here.
              </Text>
              <Pressable
                onPress={() => router.push("/trips")}
                style={[styles.ctaButton, { backgroundColor: colors.accent }]}
              >
                <Text style={styles.ctaText}>Plan a Trip</Text>
              </Pressable>
            </View>
          )}
        </View>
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
    gap: 22,
  },
  header: {
    gap: 8,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandPill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  brandText: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  profileButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  profileText: {
    fontSize: 13,
    fontWeight: "600",
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 10,
  },
  searchIcon: {
    fontSize: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  clearText: {
    fontSize: 13,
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
  linkText: {
    fontSize: 13,
    fontWeight: "600",
  },
  horizontalList: {
    gap: 12,
    paddingRight: 4,
  },
  stack: {
    gap: 10,
  },
  emptyBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    alignItems: "center",
    gap: 8,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
  ctaButton: {
    marginTop: 6,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});
