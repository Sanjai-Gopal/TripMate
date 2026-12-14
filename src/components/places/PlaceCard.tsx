import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Place, PlaceItemCategory } from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

interface PlaceCardProps {
  place: Place;
  isSelected?: boolean;
  onPress: (placeId: string) => void;
}

const CATEGORY_ICON: Record<PlaceItemCategory, { ios: string; web: string }> = {
  Hotels: { ios: 'bed.double.fill', web: 'hotel' },
  Restaurants: { ios: 'fork.knife', web: 'restaurant' },
  Cafes: { ios: 'cup.and.saucer.fill', web: 'local_cafe' },
  Attractions: { ios: 'star.fill', web: 'attractions' },
  Parks: { ios: 'leaf.fill', web: 'park' },
  Museums: { ios: 'building.columns.fill', web: 'museum' },
};

export function PlaceCard({ place, isSelected = false, onPress }: PlaceCardProps) {
  const theme = useTheme();
  const icon = CATEGORY_ICON[place.category];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${place.name}, ${place.category}, ${place.location}`}
      onPress={() => onPress(place.id)}
      style={({ pressed }) => [
        styles.cardWrapper,
        pressed && styles.pressed,
      ]}>
      <ThemedView
        type="backgroundElement"
        style={[
          styles.card,
          {
            borderColor: isSelected ? place.accentColor : theme.backgroundSelected,
          },
        ]}>
        <View style={[styles.imagePlaceholder, { backgroundColor: `${place.accentColor}22` }]}>
          <View style={[styles.iconCircle, { backgroundColor: place.accentColor }]}>
            <SymbolView
              name={{ ios: icon.ios as never, android: icon.web as never, web: icon.web as never }}
              tintColor="#ffffff"
              size={22}
            />
          </View>
          <View style={[styles.categoryBadge, { backgroundColor: theme.background }]}>
            <ThemedText type="smallBold" style={styles.categoryText}>
              {place.category}
            </ThemedText>
          </View>
        </View>

        <View style={styles.body}>
          <ThemedText type="smallBold" numberOfLines={2} style={styles.title}>
            {place.name}
          </ThemedText>
          <View style={styles.locationRow}>
            <SymbolView
              name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
              tintColor={theme.textSecondary}
              size={14}
            />
            <ThemedText
              type="small"
              themeColor="textSecondary"
              numberOfLines={1}
              style={styles.locationText}>
              {place.location}
            </ThemedText>
          </View>
        </View>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    width: '100%',
  },
  pressed: {
    opacity: 0.8,
  },
  card: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    height: 112,
    padding: Spacing.three,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Spacing.two,
  },
  categoryText: {
    fontSize: 12,
  },
  body: {
    padding: Spacing.three,
    gap: Spacing.one,
  },
  title: {
    fontSize: 16,
    lineHeight: 22,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    marginTop: Spacing.half,
  },
  locationText: {
    flex: 1,
    fontSize: 13,
  },
});
