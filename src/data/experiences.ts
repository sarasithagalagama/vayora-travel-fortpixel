import { ExperienceItem } from "@/types/travel";

export const experiences: ExperienceItem[] = [
  {
    id: "exp-caldera-sail",
    slug: "aegean-caldera-sunset-sail",
    name: "Aegean Caldera Sunset Sail",
    destinationSlug: "santorini-greece",
    destinationName: "Santorini, Greece",
    category: "Beach & Relaxation",
    durationHours: 5,
    estimatedCostUsd: 145,
    image: "/images/experiences/aegean-sail.webp",
    description:
      "Glide across Santorini's volcanic caldera aboard a spacious catamaran with swim stops in crystal-clear bays and a Mediterranean deck lunch.",
    highlights: [
      "Volcanic cove swim stops",
      "Freshly prepared Mediterranean lunch",
      "Sunset views below Oia cliffs",
    ],
  },
  {
    id: "exp-kyoto-tea",
    slug: "kyoto-private-tea-and-garden-walk",
    name: "Kyoto Tea Ceremony & Zen Garden Walk",
    destinationSlug: "kyoto-japan",
    destinationName: "Kyoto, Japan",
    category: "Culture",
    durationHours: 3,
    estimatedCostUsd: 95,
    image: "/images/experiences/kyoto-tea.webp",
    description:
      "Experience seasonal wagashi sweets and whisked matcha inside a quiet wooden tea pavilion overlooking a moss-lined Kyoto garden.",
    highlights: [
      "Guided introduction to chado etiquette",
      "Seasonal artisan sweets",
      "Quiet garden photography time",
    ],
  },
  {
    id: "exp-phang-nga-kayak",
    slug: "phang-nga-limestone-lagoon-kayaking",
    name: "Phang Nga Limestone Lagoon Kayaking",
    destinationSlug: "phuket-thailand",
    destinationName: "Phuket, Thailand",
    category: "Adventure",
    durationHours: 6,
    estimatedCostUsd: 110,
    image: "/images/experiences/phang-nga-kayak.webp",
    description:
      "Paddle through tranquil sea caves into hidden emerald lagoons surrounded by towering karst cliffs in the Andaman Sea.",
    highlights: [
      "Sea-cave kayak exploration",
      "Long-tail boat transfer",
      "Calm emerald lagoon views",
    ],
  },
  {
    id: "exp-ubud-culinary",
    slug: "ubud-morning-market-and-culinary-studio",
    name: "Ubud Market & Balinese Culinary Studio",
    destinationSlug: "bali-indonesia",
    destinationName: "Bali, Indonesia",
    category: "Food & Lifestyle",
    durationHours: 4,
    estimatedCostUsd: 75,
    image: "/images/experiences/ubud-culinary.webp",
    description:
      "Explore vibrant spice stalls at dawn before preparing traditional Balinese dishes in an open-air pavilion overlooking rice terraces.",
    highlights: [
      "Guided morning spice market walk",
      "Hands-on 5-dish Balinese menu",
      "Terrace-view lunch",
    ],
  },
  {
    id: "exp-lauterbrunnen-hike",
    slug: "lauterbrunnen-alpine-ridge-walk",
    name: "Lauterbrunnen Alpine Ridge Walk",
    destinationSlug: "swiss-alps-switzerland",
    destinationName: "Swiss Alps, Switzerland",
    category: "Nature & Wildlife",
    durationHours: 4.5,
    estimatedCostUsd: 120,
    image: "/images/experiences/alpine-ridge.webp",
    description:
      "Follow panoramic mountain trails above glacial valleys, wildflower meadows, and cascading alpine waterfalls.",
    highlights: [
      "Cableway ascent to Mürren",
      "Panoramic Bernese Oberland views",
      "Local mountain hut refreshment stop",
    ],
  },
  {
    id: "exp-paris-left-bank",
    slug: "paris-left-bank-architecture-and-bakery-walk",
    name: "Left Bank Architecture & Bakery Walk",
    destinationSlug: "paris-france",
    destinationName: "Paris, France",
    category: "City Discovery",
    durationHours: 3,
    estimatedCostUsd: 85,
    image: "/images/experiences/paris-walk.webp",
    description:
      "Stroll through Saint-Germain and the Latin Quarter, pausing at historic bookstalls, courtyards, and artisan patisseries.",
    highlights: [
      "Curated architectural route",
      "Three artisan pastry tastings",
      "Seine riverbank stories",
    ],
  },
];

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return experiences.find((e) => e.slug === slug);
}
