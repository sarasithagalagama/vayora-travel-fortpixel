import { JournalArticle } from "@/types/travel";

export const journalArticles: JournalArticle[] = [
  {
    id: "art-travel-style",
    slug: "finding-your-ideal-travel-style",
    title: "Finding Your Ideal Travel Style",
    category: "Planning & Inspiration",
    readingTimeMinutes: 5,
    publishedLabel: "Editorial Guide",
    coverImage: "/images/journal/travel-style.webp",
    excerpt:
      "How to balance cultural immersion, unhurried coastal rest, and outdoor exploration when shaping your next journey.",
    content: [
      "Every memorable journey begins with understanding the pace that energizes you most. Some travelers thrive on early-morning museum openings and vibrant city markets, while others find clarity in slow coastal mornings and scenic rail routes.",
      "Rather than packing every hour with back-to-back landmarks, consider anchoring each day around one meaningful focal point—a guided neighborhood walk, a mountain trail, or a long waterfront lunch—and leaving space for spontaneous discovery.",
      "When planning multi-stop itineraries, alternating high-energy city days with quieter nature or island stays creates a natural rhythm that prevents travel fatigue.",
    ],
    relatedDestinationSlugs: ["santorini-greece", "kyoto-japan"],
    relatedTourSlugs: ["santorini-and-the-aegean", "japan-cultural-journey"],
  },
  {
    id: "art-sri-lanka",
    slug: "discovering-the-beauty-of-sri-lanka",
    title: "Discovering the Beauty of Sri Lanka",
    category: "Destination Spotlight",
    readingTimeMinutes: 6,
    publishedLabel: "Destination Feature",
    coverImage: "/images/journal/sri-lanka-beauty.webp",
    excerpt:
      "From misty highland tea estates and ancient rock fortresses to the sunlit ramparts of Galle Fort.",
    content: [
      "Few islands pack as much geographic and cultural variety into compact distances as Sri Lanka. Within a single week, travelers can climb ancient stone citadels, ride historic trains through emerald tea country, and watch sunsets over the Indian Ocean.",
      "The central highlands around Kandy and Ella offer crisp mountain air and sweeping valley views, while the southern coast invites unhurried days along palm-fringed bays and historic colonial-era forts.",
      "Always check official government travel advisories and seasonal monsoon patterns before finalizing your travel dates.",
    ],
    relatedDestinationSlugs: ["sri-lanka"],
    relatedTourSlugs: ["sri-lanka-island-discovery"],
  },
  {
    id: "art-mediterranean",
    slug: "planning-a-mediterranean-island-escape",
    title: "Planning a Mediterranean Island Escape",
    category: "Coastal Journeys",
    readingTimeMinutes: 5,
    publishedLabel: "Coastal Guide",
    coverImage: "/images/journal/mediterranean-escape.webp",
    excerpt:
      "Practical ways to combine cliffside villages, Aegean sailing days, and shoulder-season tranquility.",
    content: [
      "A Mediterranean island escape is at its best when you embrace early mornings and golden-hour evenings. Walking cliffside paths in Santorini before midday brings quiet light over whitewashed domes and deep-blue water.",
      "Pair land-based village exploration with at least one full day on the water—sailing across volcanic calderas reveals coves and coastlines unreachable by road.",
      "For current ferry schedules, port advisories, and entry requirements, always consult official local transport and tourism authorities.",
    ],
    relatedDestinationSlugs: ["santorini-greece", "rome-italy"],
    relatedTourSlugs: ["santorini-and-the-aegean", "discover-rome"],
  },
  {
    id: "art-balanced-itinerary",
    slug: "creating-a-balanced-travel-itinerary",
    title: "Creating a Balanced Travel Itinerary",
    category: "Trip Planning",
    readingTimeMinutes: 4,
    publishedLabel: "Planning Guide",
    coverImage: "/images/journal/balanced-itinerary.webp",
    excerpt:
      "A simple framework for organizing flights, accommodation, and daily activities without over-scheduling.",
    content: [
      "A well-structured itinerary acts as a supportive framework rather than a rigid checklist. Start by locking in your arrival and departure windows, then group nearby neighborhoods or regions together to minimize transit time.",
      "Using a dedicated trip planner helps you visualize daily pacing and keep track of estimated costs across flights, stays, and experiences in one place.",
      "Leave at least one open afternoon every three days—often the most memorable cafés, viewpoints, and conversations happen in unscheduled hours.",
    ],
    relatedDestinationSlugs: ["paris-france", "singapore"],
    relatedTourSlugs: ["parisian-city-escape", "singapore-city-discovery"],
  },
  {
    id: "art-japan-culture",
    slug: "exploring-japan-through-culture-and-nature",
    title: "Exploring Japan Through Culture and Nature",
    category: "Cultural Discovery",
    readingTimeMinutes: 6,
    publishedLabel: "Culture & Nature",
    coverImage: "/images/journal/japan-culture-nature.webp",
    excerpt:
      "Experiencing Kyoto's bamboo groves, wooden streetscapes, and quiet temple gardens with mindfulness.",
    content: [
      "Kyoto's enduring appeal lies in the harmony between human craft and the natural world. Moss-covered temple courtyards, cedar-framed tea rooms, and riverside bamboo groves invite slower observation.",
      "Visiting major shrines early in the morning rewards travelers with tranquil atmosphere and soft light filtering through maple and cedar trees.",
      "Before traveling, verify current entry guidelines and regional rail pass options through official Japanese tourism and transport channels.",
    ],
    relatedDestinationSlugs: ["kyoto-japan"],
    relatedTourSlugs: ["japan-cultural-journey"],
  },
  {
    id: "art-international-prep",
    slug: "preparing-for-your-next-international-journey",
    title: "Preparing for Your Next International Journey",
    category: "Travel Readiness",
    readingTimeMinutes: 5,
    publishedLabel: "Preparation Guide",
    coverImage: "/images/journal/international-prep.webp",
    excerpt:
      "Essential steps for verifying passports, official entry rules, and travel insurance before departure.",
    content: [
      "Thoughtful preparation before departure ensures a smoother experience on the ground. Begin by checking passport validity—many destinations require at least six months of validity beyond your planned return date.",
      "Always verify current visa requirements, health advisories, and entry declarations directly through official government and embassy websites rather than relying on third-party summaries.",
      "Comprehensive travel insurance, digital copies of key bookings, and a clear packing list tailored to your destination's climate complete a confident pre-trip checklist.",
    ],
    relatedDestinationSlugs: ["dubai-uae", "swiss-alps-switzerland"],
    relatedTourSlugs: ["dubai-city-experience", "swiss-alpine-adventure"],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((a) => a.slug === slug);
}
