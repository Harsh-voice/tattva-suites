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
  priceNight: string;
  priceMonthly: string;
};

export const rooms: Room[] = [
  {
    slug: "premier-suite",
    name: "Premier Suite",
    badge: "Most Spacious",
    badgeVariant: "gold",
    tagline: "The full apartment experience — three bedrooms, no compromise",
    shortDesc: "Three bedrooms, two living zones, a private kitchen. The benchmark for extended-stay comfort in Kharadi.",
    description:
      "The Premier Suite is Urban Nest's flagship accommodation — a fully furnished three-bedroom apartment designed for the professional who expects more than a standard hotel room. Warm-toned furnishings, dedicated work zones, generous wardrobe space, and a private kitchen that functions as one. Each bedroom is private and independently keyed, while the living areas are designed with the kind of space that doesn't ask you to choose between working and resting.",
    units: 4,
    highlights: [
      "Largest footprint in the property",
      "Three private bedrooms — each fully furnished",
      "Dedicated study alcove with task lighting",
    ],
    features: [
      "3 private bedrooms with premium mattresses",
      "Individual wardrobes with full-length mirror",
      "Fully equipped private kitchen",
      "Spacious living and dining area",
      "High-speed Wi-Fi (dedicated router)",
      "Split AC in every bedroom",
      "Daily housekeeping",
      "24-hour reception",
      "Room service 7am to 11pm",
      "24-hour CCTV and smart door lock",
      "Power backup",
    ],
    heroPlaceholder: "Premier",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    priceNight: "Rs. 7,500",
    priceMonthly: "Rs. 1,40,000",
  },
  {
    slug: "executive-suite",
    name: "Executive Suite",
    badge: "Best Seller",
    badgeVariant: "dark",
    tagline: "Intimate, well-planned, and genuinely liveable",
    shortDesc: "Two private bedrooms in a thoughtfully designed suite — ideal for the working professional on an extended stay.",
    description:
      "The Executive Suite offers a considered balance of private space and shared comfort. Two guests each have a private, fully furnished bedroom while sharing a well-designed kitchen and living area. The layout is efficient where space is concerned and generous where it matters — a suite that feels like a home, serviced like a hotel.",
    units: 4,
    highlights: [
      "2 private bedrooms — one per guest",
      "Functional kitchen with chimney and hob",
      "Smart split AC in every room",
    ],
    features: [
      "2 private bedrooms with premium mattresses",
      "Individual wardrobes and study desks",
      "Fully equipped kitchen",
      "Living and dining area",
      "High-speed Wi-Fi",
      "Split AC in all rooms",
      "Daily housekeeping",
      "24-hour reception",
      "Room service 7am to 11pm",
      "24-hour CCTV and smart door lock",
      "Power backup",
    ],
    heroPlaceholder: "Executive",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    priceNight: "Rs. 5,200",
    priceMonthly: "Rs. 98,000",
  },
  {
    slug: "signature-king",
    name: "Signature King Room",
    badge: "Private Balcony",
    badgeVariant: "gold",
    tagline: "Your own retreat — with a view",
    shortDesc: "A generous private room with an exclusive balcony. Space, light, and air — yours alone.",
    description:
      "The Signature King Room is Urban Nest's most coveted individual accommodation. A large, private furnished room opens directly onto your own exclusive balcony — a considered luxury in the Kharadi corridor. Designed for the professional who values uninterrupted rest, a morning coffee away from the floor, and the specific quiet that only a private space can provide.",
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
      "Daily housekeeping",
      "In-room dining available",
      "24-hour reception",
      "Attached or shared bath (unit-specific)",
      "Power backup",
      "24-hour CCTV and smart door lock",
    ],
    heroPlaceholder: "Signature",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
    priceNight: "Rs. 3,500",
    priceMonthly: "Rs. 68,000",
  },
  {
    slug: "deluxe-balcony",
    name: "Deluxe Balcony Room",
    badge: "Best Value",
    badgeVariant: "cream",
    tagline: "Smart, stylish, and complete — at a considered price",
    shortDesc: "Everything required in a premium private room, with a balcony and full hotel services.",
    description:
      "The Deluxe Balcony Room delivers what a working professional actually needs — a well-designed private space with quality furnishings, a private balcony, strong connectivity, and daily housekeeping. It is our most available room for a reason: it represents the ideal balance between value and comfort for the Kharadi business corridor.",
    units: 7,
    highlights: [
      "Private balcony access",
      "Queen-size premium bed",
      "Excellent value for extended corporate stays",
    ],
    features: [
      "Queen-size bed with premium mattress",
      "Private balcony access",
      "Wardrobe with mirror",
      "Study desk and task lamp",
      "Split AC",
      "High-speed Wi-Fi",
      "Daily housekeeping",
      "In-room dining available",
      "24-hour reception",
      "24-hour CCTV and smart door lock",
      "Power backup",
    ],
    heroPlaceholder: "Deluxe",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
    priceNight: "Rs. 2,800",
    priceMonthly: "Rs. 55,000",
  },
];
