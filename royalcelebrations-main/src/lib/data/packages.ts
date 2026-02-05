export interface Package {
  id: string;
  name: string;
  category: "wedding" | "reception" | "engagement" | "corporate";
  tier: "silver" | "gold" | "platinum" | "premium";
  tagline: string;
  description: string;
  price: number;
  priceUnit: string;
  isPopular: boolean;
  features: string[];
  addOns: string[];
}

export const packages: Package[] = [
  {
    id: "wedding-silver",
    name: "Wedding Silver",
    category: "wedding",
    tier: "silver",
    tagline: "Essential Elegance",
    description: "A complete wedding package with all essential elements for a memorable celebration.",
    price: 350000,
    priceUnit: "starting",
    isPopular: false,
    features: [
      "Venue for 8 hours",
      "Basic floral décor",
      "Standard stage setup",
      "Sound system & DJ",
      "Vegetarian catering (300 pax)",
      "Basic lighting",
      "Parking for 100 cars",
      "2 Green rooms"
    ],
    addOns: ["Photography (+₹50K)", "Videography (+₹40K)", "Live band (+₹80K)"]
  },
  {
    id: "wedding-gold",
    name: "Wedding Gold",
    category: "wedding",
    tier: "gold",
    tagline: "Refined Luxury",
    description: "Enhanced wedding package with premium décor and expanded services for discerning couples.",
    price: 650000,
    priceUnit: "starting",
    isPopular: true,
    features: [
      "Venue for 12 hours",
      "Premium floral décor",
      "Custom stage with LED backdrop",
      "Premium sound & lighting",
      "Multi-cuisine catering (500 pax)",
      "Valet parking",
      "4 Green rooms + Bridal suite",
      "Event coordinator",
      "Welcome drinks & snacks",
      "Fireworks display"
    ],
    addOns: ["Mehendi setup (+₹30K)", "Pre-wedding shoot (+₹60K)"]
  },
  {
    id: "wedding-platinum",
    name: "Wedding Platinum",
    category: "wedding",
    tier: "platinum",
    tagline: "Ultimate Grandeur",
    description: "The most luxurious wedding experience with bespoke services and unlimited possibilities.",
    price: 1200000,
    priceUnit: "starting",
    isPopular: false,
    features: [
      "Exclusive venue access (24 hours)",
      "Bespoke designer décor",
      "Grand stage with 3D mapping",
      "Celebrity DJ & live orchestra",
      "7-course gourmet menu (800 pax)",
      "Valet + concierge services",
      "Luxury suite + 6 green rooms",
      "Dedicated event manager",
      "Champagne reception",
      "Drone videography",
      "Custom invitation design",
      "Guest gift hampers"
    ],
    addOns: ["Destination wedding coordination (+Custom)", "Celebrity performance (+Custom)"]
  },
  {
    id: "reception-premium",
    name: "Reception Premium",
    category: "reception",
    tier: "premium",
    tagline: "Celebrate in Style",
    description: "A premium reception package designed for grand celebrations with sophisticated styling.",
    price: 450000,
    priceUnit: "starting",
    isPopular: true,
    features: [
      "Venue for 6 hours",
      "Elegant décor with theme",
      "Stage with LED screen",
      "Premium sound system",
      "Buffet dinner (400 pax)",
      "Cocktails & mocktails",
      "Entry walkway setup",
      "Photo booth",
      "2 Green rooms"
    ],
    addOns: ["Extended hours (+₹20K/hr)", "Live performers (+₹50K)"]
  },
  {
    id: "engagement-special",
    name: "Engagement Special",
    category: "engagement",
    tier: "gold",
    tagline: "Begin Your Journey",
    description: "An intimate engagement package perfect for celebrating the first step of your forever.",
    price: 180000,
    priceUnit: "starting",
    isPopular: false,
    features: [
      "Mini hall for 5 hours",
      "Romantic floral décor",
      "Ring ceremony stage",
      "Sound system",
      "High tea + dinner (150 pax)",
      "Photography (2 hours)",
      "Changing room",
      "Decoration for couple entry"
    ],
    addOns: ["Video coverage (+₹25K)", "Extended guest list (+₹300/pax)"]
  },
  {
    id: "corporate-events",
    name: "Corporate Excellence",
    category: "corporate",
    tier: "gold",
    tagline: "Professional Precision",
    description: "Comprehensive corporate event package for conferences, award ceremonies, and business celebrations.",
    price: 280000,
    priceUnit: "starting",
    isPopular: false,
    features: [
      "Conference hall for 8 hours",
      "Professional AV setup",
      "Podium & stage",
      "WiFi access",
      "Business lunch + tea breaks",
      "Registration desk setup",
      "Projector & screens",
      "Event coordination",
      "Parking for 80 cars"
    ],
    addOns: ["Gala dinner (+₹1.5L)", "Team building activities (+₹50K)"]
  }
];

export const getPackagesByCategory = (category: Package["category"]): Package[] => {
  return packages.filter(pkg => pkg.category === category);
};

export const getPopularPackages = (): Package[] => {
  return packages.filter(pkg => pkg.isPopular);
};
