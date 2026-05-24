export type Amenity = {
  id: string;
  label: string;
  description: string;
  category: "connectivity" | "comfort" | "security" | "lifestyle";
  iconName: string;
};

export const amenities: Amenity[] = [
  // Connectivity
  {
    id: "wifi",
    label: "High-Speed Wi-Fi",
    description: "Dedicated router per flat — 100 Mbps fibre, not shared building bandwidth.",
    category: "connectivity",
    iconName: "Wifi",
  },
  {
    id: "power",
    label: "Power Backup",
    description: "Inverter backup for fans, lights, and Wi-Fi during outages.",
    category: "connectivity",
    iconName: "Zap",
  },
  // Comfort
  {
    id: "ac",
    label: "Split AC",
    description: "Energy-efficient inverter ACs in every bedroom — not just common areas.",
    category: "comfort",
    iconName: "Wind",
  },
  {
    id: "furnished",
    label: "Fully Furnished",
    description: "Premium mattress, wardrobe, study desk, chair, and bedside storage.",
    category: "comfort",
    iconName: "Sofa",
  },
  {
    id: "housekeeping",
    label: "Daily Housekeeping",
    description: "Professional cleaning 6 days a week — rooms and common areas.",
    category: "comfort",
    iconName: "Sparkles",
  },
  {
    id: "laundry",
    label: "Laundry Service",
    description: "On-site washer/dryer access. Ironing board in each flat.",
    category: "lifestyle",
    iconName: "WashingMachine",
  },
  {
    id: "kitchen",
    label: "Equipped Kitchen",
    description: "Hob, chimney, refrigerator, and cookware — for suites.",
    category: "lifestyle",
    iconName: "UtensilsCrossed",
  },
  {
    id: "balcony",
    label: "Private Balconies",
    description: "Available on King and Deluxe rooms — your own outdoor space.",
    category: "lifestyle",
    iconName: "Sailboat",
  },
  // Security
  {
    id: "cctv",
    label: "24/7 CCTV",
    description: "Full-property surveillance — entrance, corridors, parking.",
    category: "security",
    iconName: "Camera",
  },
  {
    id: "smartlock",
    label: "Smart Door Locks",
    description: "Keypad entry on flat doors — no key loss, full access control.",
    category: "security",
    iconName: "Lock",
  },
  {
    id: "security",
    label: "Ladies-Only Property",
    description: "Entire building exclusively for women — by design, not policy alone.",
    category: "security",
    iconName: "Shield",
  },
  {
    id: "parking",
    label: "Two-Wheeler Parking",
    description: "Covered two-wheeler parking within the compound.",
    category: "lifestyle",
    iconName: "ParkingCircle",
  },
];

export const amenityStrip = [
  { label: "Wi-Fi", iconName: "Wifi" },
  { label: "Split AC", iconName: "Wind" },
  { label: "24/7 Security", iconName: "Shield" },
  { label: "Balconies", iconName: "TreePine" },
  { label: "Laundry", iconName: "Layers" },
  { label: "Parking", iconName: "ParkingCircle" },
  { label: "Housekeeping", iconName: "Sparkles" },
  { label: "Power Backup", iconName: "Zap" },
];
