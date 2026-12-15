import { Pressable, StyleSheet, Text, View } from "react-native";
import type { HomeColors } from "./DestinationCard";

export function QuickActions({
  colors,
  onExplore,
  onPlanTrip,
  onSaved,
}: {
  colors: HomeColors;
  onExplore: () => void;
  onPlanTrip: () => void;
  onSaved: () => void;
}) {
  const actions = [
    { label: "Explore Places", subtitle: "Browse nearby spots", onPress: onExplore },
    { label: "Plan a Trip", subtitle: "Organize itineraries", onPress: onPlanTrip },
    { label: "Saved Places", subtitle: "View your picks", onPress: onSaved },
  ];

  return (
    <View style={styles.row}>
      {actions.map((action) => (
        <Pressable
          key={action.label}
          onPress={action.onPress}
          style={({ pressed }) => [
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.88 : 1,
            },
          ]}
        >
          <View style={[styles.dot, { backgroundColor: colors.pale }]}>
            <View style={[styles.innerDot, { backgroundColor: colors.accent }]} />
          </View>
          <Text style={[styles.label, { color: colors.ink }]} numberOfLines={1}>
            {action.label}
          </Text>
          <Text style={[styles.subtitle, { color: colors.muted }]} numberOfLines={1}>
            {action.subtitle}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  card: {
    flexGrow: 1,
    flexBasis: 105,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    gap: 6,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  innerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 11,
  },
});
