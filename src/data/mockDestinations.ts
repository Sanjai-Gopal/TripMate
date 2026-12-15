export type Destination = {
  id: string;
  name: string;
  location: string;
  tag: string;
  image: number;
};

export type RecentTrip = {
  id: string;
  title: string;
  destination: string;
  dates: string;
  status: "Upcoming" | "Completed" | "Draft";
};

export const mockDestinations: Destination[] = [
  {
    id: "dest-old-town",
    name: "Old Town Lookout",
    location: "Historic Quarter",
    tag: "Scenic",
    image: require("@/assets/images/places/attraction.jpg"),
  },
  {
    id: "dest-riverside",
    name: "Riverside Park",
    location: "Riverside",
    tag: "Outdoors",
    image: require("@/assets/images/places/park.jpg"),
  },
  {
    id: "dest-arts-district",
    name: "The City Museum",
    location: "Arts District",
    tag: "Culture",
    image: require("@/assets/images/places/museum.jpg"),
  },
  {
    id: "dest-fern-hotel",
    name: "The Fern Hotel",
    location: "Central District",
    tag: "Stay",
    image: require("@/assets/images/places/hotel.jpg"),
  },
];

export const mockRecentTrips: RecentTrip[] = [
  {
    id: "trip-1",
    title: "Weekend Heritage Walk",
    destination: "Old Town & Arts District",
    dates: "Dec 20 – Dec 22",
    status: "Upcoming",
  },
  {
    id: "trip-2",
    title: "Riverside Cafe Hopping",
    destination: "Market Street & Riverside",
    dates: "Nov 14 – Nov 15",
    status: "Completed",
  },
];
