export type TripStatus = "Upcoming" | "Completed";

export type Trip = {
  id: string;
  destination: string;
  title: string;
  dates: string;
  description: string;
  status: TripStatus;
  image: number;
};

export const mockTrips: Trip[] = [
  {
    id: "trip-heritage",
    destination: "Old Town & Arts District",
    title: "Weekend Heritage Walk",
    dates: "Dec 20 – Dec 22, 2026",
    description:
      "Two days exploring historic lookouts, local galleries, and neighborhood cafes.",
    status: "Upcoming",
    image: require("@/assets/images/places/attraction.jpg"),
  },
  {
    id: "trip-hilltop",
    destination: "North Hill",
    title: "Hilltop Garden Retreat",
    dates: "Jan 09 – Jan 11, 2027",
    description:
      "A quiet weekend stay surrounded by open trails, parks, and morning coffee spots.",
    status: "Upcoming",
    image: require("@/assets/images/places/hotel.jpg"),
  },
  {
    id: "trip-riverside",
    destination: "Riverside & Market Street",
    title: "Riverside Cafe Hopping",
    dates: "Nov 14 – Nov 15, 2026",
    description:
      "Morning walk along the riverfront paired with stops at local roasteries.",
    status: "Completed",
    image: require("@/assets/images/places/park.jpg"),
  },
  {
    id: "trip-museum",
    destination: "Arts District",
    title: "City Museum Day",
    dates: "Oct 05, 2026",
    description:
      "Afternoon exhibition tour followed by dinner at Olive Table.",
    status: "Completed",
    image: require("@/assets/images/places/museum.jpg"),
  },
];
