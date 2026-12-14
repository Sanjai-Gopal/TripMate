export const PLACE_CATEGORIES = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

export type PlaceCategory = (typeof PLACE_CATEGORIES)[number];
export type PlaceItemCategory = Exclude<PlaceCategory, 'All'>;

export interface Place {
  id: string;
  name: string;
  category: PlaceItemCategory;
  location: string;
  accentColor: string;
}

export const MOCK_PLACES: Place[] = [
  {
    id: 'place-grand-courtyard-hotel',
    name: 'The Courtyard Residency',
    category: 'Hotels',
    location: 'Civil Lines, Prayagraj',
    accentColor: '#3B82F6',
  },
  {
    id: 'place-riverview-inn',
    name: 'Sangam Riverview Suites',
    category: 'Hotels',
    location: 'Daraganj Ghat Road',
    accentColor: '#2563EB',
  },
  {
    id: 'place-spice-veranda',
    name: 'Spice Veranda Kitchen',
    category: 'Restaurants',
    location: 'MG Marg, Civil Lines',
    accentColor: '#EF4444',
  },
  {
    id: 'place-tandoor-bistro',
    name: 'Old Town Tandoor & Bistro',
    category: 'Restaurants',
    location: 'Katra Market Square',
    accentColor: '#DC2626',
  },
  {
    id: 'place-kulhad-roastery',
    name: 'Kulhad & Bean Roastery',
    category: 'Cafes',
    location: 'Jhalwa Main Road',
    accentColor: '#D97706',
  },
  {
    id: 'place-cedar-press-cafe',
    name: 'Cedar Press Coffee House',
    category: 'Cafes',
    location: 'University Road',
    accentColor: '#B45309',
  },
  {
    id: 'place-triveni-sangam',
    name: 'Triveni Sangam Point',
    category: 'Attractions',
    location: 'Sangam Confluence Area',
    accentColor: '#8B5CF6',
  },
  {
    id: 'place-khusro-bagh',
    name: 'Khusro Bagh Heritage Gate',
    category: 'Attractions',
    location: 'Lukerganj',
    accentColor: '#7C3AED',
  },
  {
    id: 'place-chandrashekhar-park',
    name: 'Chandra Shekhar Azad Park',
    category: 'Parks',
    location: 'George Town',
    accentColor: '#10B981',
  },
  {
    id: 'place-botanical-walk',
    name: 'Jhalwa Botanical Trail',
    category: 'Parks',
    location: 'Deoghat, Jhalwa',
    accentColor: '#059669',
  },
  {
    id: 'place-allahabad-museum',
    name: 'Allahabad Public Museum',
    category: 'Museums',
    location: 'Kamla Nehru Road',
    accentColor: '#0EA5E9',
  },
  {
    id: 'place-anand-bhavan',
    name: 'Anand Bhavan Historic House & Planetarium',
    category: 'Museums',
    location: 'Tagore Town',
    accentColor: '#0284C7',
  },
];

export function filterPlaces(
  places: readonly Place[],
  searchQuery: string,
  category: PlaceCategory
): Place[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return places.filter((place) => {
    const matchesCategory = category === 'All' || place.category === category;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      place.name.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}
