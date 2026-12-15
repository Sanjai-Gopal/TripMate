import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  SavedPlaceCard,
  type SavedColors,
} from "@/components/saved/SavedPlaceCard";
import { useThemeMode } from "@/context/theme-mode";
import { mockPlaces } from "@/features/places/mockPlaces";

const theme: Record<"light" | "dark", SavedColors> = {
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

const initialSavedPlaces = mockPlaces.slice(0, 4);

export default function SavedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorMode } = useThemeMode();
  const colors = theme[colorMode];

  const [savedPlaces, setSavedPlaces] = useState(initialSavedPlaces);

  const handleRemove = (id: string) => {
    setSavedPlaces((prev) => prev.filter((place) => place.id !== id));
  };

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
            <Text style={[styles.heading, { color: colors.ink }]}>
              Saved Places
            </Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
              Your favorite spots saved for upcoming trips.
            </Text>
          </View>
          {savedPlaces.length === 0 ? (
            <Pressable
              onPress={() => setSavedPlaces(initialSavedPlaces)}
              style={({ pressed }) => [
                styles.resetButton,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.resetText, { color: colors.accent }]}>
                Restore
              </Text>
            </Pressable>
          ) : null}
        </View>

        {savedPlaces.length === 0 ? (
          <View
            style={[
              styles.emptyBox,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={[styles.emptyIcon, { backgroundColor: colors.pale }]}>
              <Text style={[styles.emptyIconText, { color: colors.accent }]}>
                ♡
              </Text>
            </View>
            <Text style={[styles.emptyTitle, { color: colors.ink }]}>
              No saved places yet
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.muted }]}>
              Browse hotels, cafes, parks, and landmarks in Explore to save
              places for later.
            </Text>
            <Pressable
              onPress={() => router.push("/explore")}
              style={[styles.ctaButton, { backgroundColor: colors.accent }]}
            >
              <Text style={styles.ctaText}>Go to Explore</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.stack}>
            {savedPlaces.map((place) => (
              <SavedPlaceCard
                key={place.id}
                place={place}
                colors={colors}
                onRemove={() => handleRemove(place.id)}
                onPress={() => router.push("/explore")}
              />
            ))}
          </View>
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
    gap: 22,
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
  resetButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 4,
  },
  resetText: {
    fontSize: 12,
    fontWeight: "600",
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
