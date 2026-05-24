export type Room = {
  slug: string;
  name: string;
  badge: string;
  badgeVariant: "gold" | "cream" | "dark";
  tagline: string;
  shortDesc: string;
  description: string;
  units: number;
  highlights: string[];
  features: string[];
  heroPlaceholder: string;
  image: string;
};

export const rooms: Room[] = [
  {
    slug: "3bhk-suite",
    name: "3 BHK Suite",
    badge: "Most Spacious",
    badgeVariant: "gold",
    tagline: "The full apartment experience — no compromises",
    shortDesc: "Three bedrooms, two living zones, and a kitchen. The closest thing to home.",
    description:
      "The 3 BHK Suite is Urban Nest's flagship offering — a fully furnished three-bedroom apartment designed for women who refuse to trade comfort for convenience. Thoughtfully appointed with warm-toned furniture, dedicated study zones, ample wardrobe space, and a shared kitchen that actually functions. Each unit is shared between three residents, giving everyone a private room with their own key while enjoying spacious common areas that don't feel cramped.",
    units: 4,
    highlights: [
      "Largest footprint in our entire property",
      "Private bedroom per occupant — fully furnished",
      "Dedicated study alcove with task lighting",
    ],
    features: [
      "3 private bedrooms with premium mattresses",
      "Individual wardrobes with full-length mirror",
      "Fully equipped shared kitchen",
      "Spacious drawing & dining area",
      "High-speed Wi-Fi (dedicated router per flat)",
      "Split AC in every bedroom",
      "Housekeeping 6 days a week",
      "24-hour CCTV & smart door lock",
      "Power backup for essentials",
    ],
    heroPlaceholder: "3bhk",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "2bhk-suite",
    name: "2 BHK Suite",
    badge: "Best Seller",
    badgeVariant: "dark",
    tagline: "Intimate, well-planned, and genuinely liveable",
    shortDesc: "Two private bedrooms in a thoughtfully designed apartment — ideal for working professionals.",
    description:
      "The 2 BHK Suite offers a curated balance of privacy and shared living. Two occupants each enjoy a private, fully furnished bedroom while sharing a well-designed kitchen and living space. Ideal for two colleagues or friends who want the PG model with none of the compromise. The layout is tight where it counts and generous where it matters.",
    units: 4,
    highlights: [
      "2 private bedrooms — one each per occupant",
      "Functional kitchen with chimney & hob",
      "Smart split AC in every room",
    ],
    features: [
      "2 private bedrooms with premium mattresses",
      "Individual wardrobes and study desks",
      "Fully equipped kitchen",
      "Living & dining area",
      "High-speed Wi-Fi",
      "Split AC in all rooms",
      "Housekeeping 6 days a week",
      "24-hour CCTV & smart door lock",
      "Power backup",
    ],
    heroPlaceholder: "2bhk",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "king-room",
    name: "King Room with Balcony",
    badge: "Private Balcony",
    badgeVariant: "gold",
    tagline: "Your own retreat — with a view",
    shortDesc: "A generous private room with an exclusive balcony. Space, light, and air — yours alone.",
    description:
      "The King Room with Balcony is Urban Nest's most coveted solo offering. A large, private furnished room opens directly onto your own exclusive balcony — a rare luxury in Kharadi accommodation. This room is designed for the professional who values their own space, a morning coffee away from the crowd, and a genuinely restful night's sleep.",
    units: 4,
    highlights: [
      "Exclusive private balcony",
      "King-size premium mattress",
      "Floor-to-ceiling wardrobe",
    ],
    features: [
      "King-size bed with orthopedic mattress",
      "Private exclusive balcony",
      "Floor-to-ceiling wardrobe",
      "Study desk with ergonomic chair",
      "Split AC",
      "High-speed Wi-Fi",
      "Housekeeping 6 days a week",
      "Attached or shared bath (unit-specific)",
      "Power backup",
      "24-hour CCTV & smart door lock",
    ],
    heroPlaceholder: "king",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "deluxe-room",
    name: "Deluxe Room with Balcony",
    badge: "Best Value",
    badgeVariant: "cream",
    tagline: "Smart, stylish, and complete — at a considered price",
    shortDesc: "Everything you need in a premium private room, with a balcony and none of the fluff.",
    description:
      "The Deluxe Room with Balcony delivers exactly what a working professional needs — a well-designed private space with quality furnishings, a private balcony, strong connectivity, and daily housekeeping — without the square footage premium. It's our highest-availability room for a reason: it's the sweet spot between value and livability.",
    units: 7,
    highlights: [
      "Private balcony access",
      "Queen-size premium bed",
      "Excellent value for Kharadi corridor",
    ],
    features: [
      "Queen-size bed with premium mattress",
      "Private balcony access",
      "Wardrobe with mirror",
      "Study desk and task lamp",
      "Split AC",
      "High-speed Wi-Fi",
      "Housekeeping 6 days a week",
      "24-hour CCTV & smart door lock",
      "Power backup",
    ],
    heroPlaceholder: "deluxe",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
  },
];
