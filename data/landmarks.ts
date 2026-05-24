export type Landmark = {
  id: string;
  number: string;
  name: string;
  distance: string;
  time: string;
  description: string;
  category: "work" | "daily" | "transport" | "health";
};

export const landmarks: Landmark[] = [
  {
    id: "eon",
    number: "01",
    name: "EON IT Park",
    distance: "2.1 km",
    time: "~5 min",
    description: "Pune's largest IT park — home to Cognizant, TCS, Infosys, and 150+ tech companies.",
    category: "work",
  },
  {
    id: "wtc",
    number: "02",
    name: "World Trade Centre, Kharadi",
    distance: "2.4 km",
    time: "~6 min",
    description: "Premium commercial hub with global Fortune 500 offices and co-working spaces.",
    category: "work",
  },
  {
    id: "shell",
    number: "03",
    name: "Shell Petrol Pump",
    distance: "0.1 km",
    time: "1 min walk",
    description: "Landmark directly on Mundwa-Kharadi Road — the easiest way to direct anyone to us.",
    category: "daily",
  },
  {
    id: "saibharat",
    number: "04",
    name: "Sai Bharat Gas Agency",
    distance: "50 m",
    time: "30 sec walk",
    description: "In the lane beside Urban Nest — the most precise navigation point on the street.",
    category: "daily",
  },
  {
    id: "infosys",
    number: "05",
    name: "Infosys BPO, Hinjewadi",
    distance: "12 km",
    time: "~20 min",
    description: "Accessible via Nagar Road. Pune's western IT corridor within commuting reach.",
    category: "work",
  },
  {
    id: "supermarket",
    number: "06",
    name: "D-Mart & Supermarkets",
    distance: "< 1 km",
    time: "~3 min",
    description: "Daily groceries and household needs without going out of your way.",
    category: "daily",
  },
  {
    id: "hospital",
    number: "07",
    name: "Columbia Asia Hospital",
    distance: "1.8 km",
    time: "~5 min",
    description: "24-hour emergency care — because safety isn't just about locks and cameras.",
    category: "health",
  },
  {
    id: "airport",
    number: "08",
    name: "Pune International Airport",
    distance: "4.2 km",
    time: "~12 min",
    description: "Weekend travel without the Sunday-night anxiety of a long airport commute.",
    category: "transport",
  },
];

export const directions = [
  {
    from: "Hinjewadi (IT Hub)",
    steps: "Take NH48 → Exit at Wakad → Nagar Road → Kharadi Bridge → Mundwa-Kharadi Road. Shell Petrol Pump on your right — we're 50m behind it.",
    duration: "~25 min",
  },
  {
    from: "Magarpatta City",
    steps: "Exit Magarpatta → NIBM Road → Hadapsar → Bhekrai Nagar → Mundwa-Kharadi Road. Look for Shell Pump on the left.",
    duration: "~15 min",
  },
  {
    from: "Viman Nagar / Airport",
    steps: "Airport Road → Nagar Road → Wadgaon Sheri → Kharadi → Mundwa-Kharadi Road. Shell Petrol Pump visible on the left.",
    duration: "~12 min",
  },
];
