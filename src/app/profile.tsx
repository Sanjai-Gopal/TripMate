import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ProfileSectionRow,
  type ProfileColors,
} from "@/components/profile/ProfileSectionRow";
import { useThemeMode } from "@/context/theme-mode";

const theme: Record<"light" | "dark", ProfileColors> = {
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

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorMode, toggleColorMode } = useThemeMode();
  const colors = theme[colorMode];

  const [name, setName] = useState("Aarav Sharma");
  const [bio, setBio] = useState("Weekend explorer · Coimbatore");
  const [editing, setEditing] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [infoBanner, setInfoBanner] = useState<string | null>(null);

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "TM";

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
          <Text style={[styles.heading, { color: colors.ink }]}>My Profile</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Manage your TripMate preferences and quick shortcuts.
          </Text>
        </View>

        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.profileTop}>
            <View style={[styles.avatar, { backgroundColor: colors.pale }]}>
              <Text style={[styles.avatarText, { color: colors.accent }]}>
                {initials}
              </Text>
            </View>
            <View style={styles.profileMeta}>
              <Text style={[styles.userName, { color: colors.ink }]}>
                {name}
              </Text>
              <Text style={[styles.userBio, { color: colors.muted }]}>
                {bio}
              </Text>
            </View>
            <Pressable
              onPress={() => setEditing((prev) => !prev)}
              style={({ pressed }) => [
                styles.editButton,
                {
                  backgroundColor: colors.pale,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <Text style={[styles.editButtonText, { color: colors.accent }]}>
                {editing ? "Done" : "Edit"}
              </Text>
            </Pressable>
          </View>

          {editing ? (
            <View style={[styles.editForm, { borderTopColor: colors.border }]}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Display name"
                placeholderTextColor={colors.muted}
                style={[
                  styles.input,
                  {
                    color: colors.ink,
                    borderColor: colors.border,
                    backgroundColor: colors.background,
                  },
                ]}
              />
              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Short bio"
                placeholderTextColor={colors.muted}
                style={[
                  styles.input,
                  {
                    color: colors.ink,
                    borderColor: colors.border,
                    backgroundColor: colors.background,
                  },
                ]}
              />
            </View>
          ) : null}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.muted }]}>
            ACCOUNT
          </Text>
          <View
            style={[
              styles.cardGroup,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <ProfileSectionRow
              title="My Trips"
              subtitle="View upcoming and completed trips"
              colors={colors}
              onPress={() => router.push("/trips")}
            />
            <ProfileSectionRow
              title="Saved Places"
              subtitle="Browse your bookmarked destinations"
              colors={colors}
              onPress={() => router.push("/saved")}
            />
            <ProfileSectionRow
              title="About TripMate"
              subtitle="Version 1.0.0 · Travel companion"
              colors={colors}
              showBorderBottom={false}
              onPress={() =>
                setInfoBanner(
                  "TripMate v1.0.0 helps you discover places and organize itineraries.",
                )
              }
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.muted }]}>
            SETTINGS
          </Text>
          <View
            style={[
              styles.cardGroup,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <ProfileSectionRow
              title="Notifications"
              subtitle="Trip reminders and place updates"
              value={notificationsEnabled ? "On" : "Off"}
              colors={colors}
              onPress={() => setNotificationsEnabled((prev) => !prev)}
            />
            <ProfileSectionRow
              title="Appearance"
              subtitle="Switch between light and dark mode"
              value={colorMode === "dark" ? "Dark" : "Light"}
              colors={colors}
              onPress={toggleColorMode}
            />
            <ProfileSectionRow
              title="Help and Support"
              subtitle="FAQs and feedback"
              colors={colors}
              showBorderBottom={false}
              onPress={() =>
                setInfoBanner(
                  "Need help? Reach out to the TripMate team on Discord.",
                )
              }
            />
          </View>
        </View>

        {infoBanner ? (
          <View
            style={[
              styles.banner,
              { backgroundColor: colors.pale, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.bannerText, { color: colors.ink }]}>
              {infoBanner}
            </Text>
            <Pressable onPress={() => setInfoBanner(null)}>
              <Text style={[styles.bannerDismiss, { color: colors.accent }]}>
                Dismiss
              </Text>
            </Pressable>
          </View>
        ) : null}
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
  profileCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  profileTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "800",
  },
  profileMeta: {
    flex: 1,
    gap: 3,
  },
  userName: {
    fontSize: 17,
    fontWeight: "700",
  },
  userBio: {
    fontSize: 13,
  },
  editButton: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: "700",
  },
  editForm: {
    borderTopWidth: 1,
    paddingTop: 12,
    gap: 10,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
    paddingHorizontal: 4,
  },
  cardGroup: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  banner: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  bannerDismiss: {
    fontSize: 13,
    fontWeight: "700",
  },
});
