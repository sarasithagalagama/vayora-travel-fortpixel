export type TravelStyle =
  | "Adventure"
  | "Culture"
  | "Beach"
  | "City Break"
  | "Luxury"
  | "Nature";

export type EditorialLabel =
  | "Island Escape"
  | "Cultural Discovery"
  | "City Experience"
  | "Nature Retreat";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  editorialLabel: EditorialLabel;
  travelStyle: TravelStyle;
  startingPriceUsd: number;
  tagline: string;
  overview: string;
  highlights: string[];
  suggestedIdeas: string[];
  cardImage: string;
  heroImage: string;
  galleryImages: string[];
  featuredOnHome?: boolean;
  coordinates: { lat: number; lng: number };
}

export interface TourDay {
  day: number;
  title: string;
  location: string;
  activities: string[];
  notes: string;
  image?: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  durationDays: number;
  priceUsd: number;
  travelStyle: TravelStyle;
  groupSize: string;
  heroImage: string;
  galleryImages: string[];
  overview: string;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  accommodationConcept: string;
  transportationOverview: string;
  preparationNotes: string[];
  cancellationInfo: string;
  itinerary: TourDay[];
  relatedSlugs: string[];
  featuredOnHome?: boolean;
}

export interface HotelRoom {
  id: string;
  name: string;
  maxAdults: number;
  maxChildren: number;
  sizeSqm: number;
  bedType: string;
  nightlyRateUsd: number;
  features: string[];
}

export interface HotelConcept {
  id: string;
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  type:
    | "Luxury Coastal Resort"
    | "Boutique City Hotel"
    | "Tropical Private Villa"
    | "Mountain Retreat"
    | "Contemporary Business Hotel"
    | "Beachfront Accommodation";
  nightlyRateUsd: number;
  maxOccupancy: number;
  heroImage: string;
  galleryImages: string[];
  description: string;
  facilities: string[];
  checkInTime: string;
  checkOutTime: string;
  rooms: HotelRoom[];
}

export interface Airport {
  code: string;
  city: string;
  country: string;
  name: string;
  timezoneOffset: number;
}

export interface FlightOffer {
  id: string;
  carrierName: string;
  carrierCode: string;
  flightNumber: string;
  originCode: string;
  destinationCode: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: 0 | 1 | 2;
  stopCity?: string;
  cabinClass: "Economy" | "Premium Economy" | "Business" | "First";
  baggage: string;
  baseFareUsd: number;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  category:
    | "Adventure"
    | "Culture"
    | "Beach & Relaxation"
    | "Food & Lifestyle"
    | "Nature & Wildlife"
    | "City Discovery";
  durationHours: number;
  estimatedCostUsd: number;
  image: string;
  description: string;
  highlights: string[];
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTimeMinutes: number;
  publishedLabel: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  relatedDestinationSlugs: string[];
  relatedTourSlugs: string[];
}

export type SavedItemType = "destination" | "tour" | "hotel" | "experience";

export interface SavedItem {
  id: string;
  type: SavedItemType;
  slug: string;
  title: string;
  subtitle: string;
  image: string;
  priceUsd?: number;
  savedAt: string;
}

export interface ItineraryActivity {
  id: string;
  title: string;
  category: "tour" | "hotel" | "flight" | "experience" | "custom";
  dayNumber: number;
  timeSlot?: string;
  costCents: number;
  includedInPackage?: boolean;
  notes?: string;
}

export interface TripPlan {
  id: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  startDate: string;
  endDate: string;
  travelers: number;
  travelStyle: TravelStyle;
  budgetUsd: number;
  activities: ItineraryActivity[];
  transportAllowanceCents: number;
  miscAllowanceCents: number;
  updatedAt: string;
}
