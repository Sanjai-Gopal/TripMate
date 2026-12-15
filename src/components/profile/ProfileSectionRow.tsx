import { Pressable, StyleSheet, Text, View } from "react-native";

export type ProfileColors = {
  background: string;
  surface: string;
  ink: string;
  muted: string;
  border: string;
  accent: string;
  pale: string;
};

export function ProfileSectionRow({
  title,
  subtitle,
  value,
  colors,
  onPress,
  showBorderBottom = true,
}: {
  title: string;
  subtitle?: string;
  value?: string;
  colors: ProfileColors;
  onPress: () => void;
  showBorderBottom?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        {
          borderBottomColor: colors.border,
          borderBottomWidth: showBorderBottom ? 1 : 0,
          opacity: pressed ? 0.78 : 1,
        },
      ]}
    >
      <View style={styles.textBlock}>
        <Text style={[styles.title, { color: colors.ink }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.right}>
        {value ? (
          <View style={[styles.pill, { backgroundColor: colors.pale }]}>
            <Text style={[styles.pillText, { color: colors.accent }]}>
              {value}
            </Text>
          </View>
        ) : (
          <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 17,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
  },
  pill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
  },
  chevron: {
    fontSize: 20,
    fontWeight: "500",
  },
});
