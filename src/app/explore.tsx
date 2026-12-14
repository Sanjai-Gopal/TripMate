import { SymbolView } from 'expo-symbols';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PlaceCard } from '@/components/places/PlaceCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  filterPlaces,
  MOCK_PLACES,
  PLACE_CATEGORIES,
  type PlaceCategory,
} from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PlaceCategory>('All');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [isLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const filteredPlaces = useMemo(
    () => filterPlaces(MOCK_PLACES, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const selectedPlace = useMemo(
    () => MOCK_PLACES.find((place) => place.id === selectedPlaceId) ?? null,
    [selectedPlaceId]
  );

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setError(null);
  };

  const handlePlacePress = (placeId: string) => {
    setSelectedPlaceId(placeId);
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: safeAreaInsets.top + Spacing.three,
      paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.four,
    },
    ios: {
      paddingTop: safeAreaInsets.top + Spacing.three,
      paddingBottom: safeAreaInsets.bottom + BottomTabInset + Spacing.four,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.five,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <ThemedText type="subtitle">Explore Places</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Discover nearby hotels, restaurants, cafes, parks, and landmarks.
          </ThemedText>
        </View>

        <ThemedView
          type="backgroundElement"
          style={[styles.searchBar, { borderColor: theme.backgroundSelected }]}>
          <SymbolView
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            tintColor={theme.textSecondary}
            size={18}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search places..."
            placeholderTextColor={theme.textSecondary}
            accessibilityLabel="Search places"
            style={[styles.searchInput, { color: theme.text }]}
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}>
              <SymbolView
                name={{ ios: 'xmark.circle.fill', android: 'close', web: 'close' }}
                tintColor={theme.textSecondary}
                size={18}
              />
            </Pressable>
          )}
        </ThemedView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {PLACE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <Pressable
                key={category}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                onPress={() => setSelectedCategory(category)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: isActive ? theme.text : theme.backgroundElement,
                    borderColor: isActive ? theme.text : theme.backgroundSelected,
                  },
                  pressed && styles.pressed,
                ]}>
                <ThemedText
                  type="smallBold"
                  style={{
                    color: isActive ? theme.background : theme.text,
                    fontSize: 13,
                  }}>
                  {category}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>

        {selectedPlace && (
          <ThemedView
            type="backgroundElement"
            style={[styles.selectionBanner, { borderColor: selectedPlace.accentColor }]}>
            <View style={styles.selectionInfo}>
              <ThemedText type="smallBold">{selectedPlace.name}</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Ready for Place Details ({selectedPlace.id})
              </ThemedText>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedPlaceId(null)}
              style={styles.dismissButton}>
              <ThemedText type="linkPrimary">Dismiss</ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {isLoading ? (
          <ThemedView type="backgroundElement" style={styles.stateBox}>
            <ActivityIndicator size="small" color={theme.text} />
            <ThemedText type="small" themeColor="textSecondary">
              Loading places...
            </ThemedText>
          </ThemedView>
        ) : error ? (
          <ThemedView type="backgroundElement" style={styles.stateBox}>
            <ThemedText type="smallBold">Unable to load places</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
              {error}
            </ThemedText>
            <Pressable onPress={handleResetFilters} style={styles.retryButton}>
              <ThemedText type="linkPrimary">Try again</ThemedText>
            </Pressable>
          </ThemedView>
        ) : filteredPlaces.length === 0 ? (
          <ThemedView type="backgroundElement" style={styles.stateBox}>
            <SymbolView
              name={{ ios: 'magnifyingglass', android: 'search_off', web: 'search_off' }}
              tintColor={theme.textSecondary}
              size={28}
            />
            <ThemedText type="smallBold">No places found</ThemedText>
            <ThemedText type="small" themeColor="textSecondary" style={styles.centerText}>
              No places matched your current search or selected category.
            </ThemedText>
            <Pressable
              accessibilityRole="button"
              onPress={handleResetFilters}
              style={styles.retryButton}>
              <ThemedText type="linkPrimary">Reset filters</ThemedText>
            </Pressable>
          </ThemedView>
        ) : (
          <View style={styles.list}>
            <ThemedText type="small" themeColor="textSecondary">
              Showing {filteredPlaces.length}{' '}
              {filteredPlaces.length === 1 ? 'place' : 'places'}
            </ThemedText>
            {filteredPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                isSelected={place.id === selectedPlaceId}
                onPress={handlePlacePress}
              />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  header: {
    gap: Spacing.one,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.three,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: Spacing.one,
  },
  clearButton: {
    padding: Spacing.one,
  },
  chipsRow: {
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.four,
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.75,
  },
  selectionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1,
  },
  selectionInfo: {
    flex: 1,
    gap: Spacing.half,
  },
  dismissButton: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
  },
  stateBox: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.five,
    borderRadius: Spacing.three,
  },
  centerText: {
    textAlign: 'center',
  },
  retryButton: {
    marginTop: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
  list: {
    gap: Spacing.three,
  },
});
