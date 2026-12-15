import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useThemeMode } from "@/context/theme-mode";
import { mockPlaces } from "@/features/places/mockPlaces";

const theme = {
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

export default function PlaceDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorMode } = useThemeMode();
  const colors = theme[colorMode];

  const [saved, setSaved] = useState(false);

  const normalizedId = Array.isArray(id) ? id[0] : id;
  const place = mockPlaces.find((item) => item.id === normalizedId);

  const goBackToExplore = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/explore");
    }
  };

  if (!place) {
    return (
      <View
        style={[
          styles.notFoundScreen,
          {
            backgroundColor: colors.background,
            paddingTop: Math.max(insets.top + 20, 36),
            paddingBottom: Math.max(insets.bottom + 20, 36),
          },
        ]}
      >
        <View
          style={[
            styles.notFoundCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={[styles.notFoundIcon, { backgroundColor: colors.pale }]}>
            <Text style={[styles.notFoundIconText, { color: colors.accent }]}>
              ?
            </Text>
          </View>
          <Text style={[styles.notFoundTitle, { color: colors.ink }]}>
            Place not found
          </Text>
          <Text style={[styles.notFoundSubtitle, { color: colors.muted }]}>
            We could not find details for "{normalizedId ?? "unknown"}". It may
            have been removed or the link is invalid.
          </Text>
          <Pressable
            onPress={() => router.replace("/explore")}
            style={[styles.primaryButton, { backgroundColor: colors.accent }]}
          >
            <Text style={styles.primaryButtonText}>Back to Explore</Text>
          </Pressable>
        </View>
      </View>
    );
  }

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
        <View style={styles.topBar}>
          <Pressable
            onPress={goBackToExplore}
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Text style={[styles.backText, { color: colors.ink }]}>
              ← Back
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setSaved((prev) => !prev)}
            style={({ pressed }) => [
              styles.saveButton,
              {
                backgroundColor: saved ? colors.accent : colors.surface,
                borderColor: saved ? colors.accent : colors.border,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <Text
              style={[
                styles.saveText,
                { color: saved ? "#FFFFFF" : colors.ink },
              ]}
            >
              {saved ? "♥ Saved" : "♡ Save"}
            </Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.heroCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Image source={place.image} style={styles.heroImage} contentFit="cover" />
          <View style={styles.heroBody}>
            <View style={[styles.categoryPill, { backgroundColor: colors.pale }]}>
              <Text style={[styles.categoryText, { color: colors.accent }]}>
                {place.category}
              </Text>
            </View>
            <Text style={[styles.title, { color: colors.ink }]}>
              {place.name}
            </Text>
            <Text style={[styles.location, { color: colors.muted }]}>
              {place.location}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.infoCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionLabel, { color: colors.ink }]}>
            About this place
          </Text>
          <Text style={[styles.description, { color: colors.muted }]}>
            {place.description}
          </Text>
        </View>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={() => router.push("/trips")}
            style={({ pressed }) => [
              styles.primaryButton,
              styles.flexButton,
              { backgroundColor: colors.accent, opacity: pressed ? 0.9 : 1 },
            ]}
          >
            <Text style={styles.primaryButtonText}>Add to a Trip</Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/saved")}
            style={({ pressed }) => [
              styles.secondaryButton,
              styles.flexButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <Text style={[styles.secondaryButtonText, { color: colors.ink }]}>
              View Saved
            </Text>
          </Pressable>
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
    gap: 18,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  backText: {
    fontSize: 13,
    fontWeight: "600",
  },
  saveButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  saveText: {
    fontSize: 13,
    fontWeight: "700",
  },
  heroCard: {
    borderRadius: 18,
    borderWidth: 1,
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: 240,
  },
  heroBody: {
    padding: 18,
    gap: 6,
  },
  categoryPill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 2,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
  },
  location: {
    fontSize: 14,
  },
  infoCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    gap: 8,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  flexButton: {
    flex: 1,
    alignItems: "center",
  },
  primaryButton: {
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  secondaryButton: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "700",
  },
  notFoundScreen: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  notFoundCard: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 18,
    borderWidth: 1,
    padding: 28,
    alignItems: "center",
    gap: 12,
  },
  notFoundIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  notFoundIconText: {
    fontSize: 22,
    fontWeight: "800",
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: "800",
  },
  notFoundSubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});
