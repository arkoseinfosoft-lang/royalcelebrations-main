import venueLawn from "@/assets/venue-lawn.jpg";
import venueBanquet from "@/assets/venue-banquet.jpg";
import venueMini from "@/assets/venue-mini.jpg";
import venueTerrace from "@/assets/venue-terrace.jpg";
import venuePoolside from "@/assets/venue-poolside.jpg";
import heroBanquet from "@/assets/hero-banquet.jpg";

export interface Venue {
  id: string;
  slug: string;
  name: string;
  type: "banquet" | "lawn" | "terrace" | "poolside" | "mini-hall";
  tagline: string;
  description: string;
  fullDescription: string;
  location: string;
  image: string;
  gallery: string[];
  seatingCapacity: number;
  floatingCapacity: number;
  priceRange: {
    min: number;
    max: number;
    unit: string;
  };
  weekdayPrice: number;
  weekendPrice: number;
  isAC: boolean;
  isIndoor: boolean;
  parking: number;
  rooms: number;
  amenities: string[];
  eventTypes: string[];
  cateringOptions: string[];
  decorThemes: string[];
  rules: string[];
  nearbyLandmarks: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
}

export const venues: Venue[] = [
  {
    id: "1",
    slug: "grand-crystal-ballroom",
    name: "Grand Crystal Ballroom",
    type: "banquet",
    tagline: "Where Grandeur Meets Elegance",
    description: "Our flagship AC banquet hall with crystal chandeliers, accommodating up to 1200 guests in unparalleled luxury.",
    fullDescription: "The Grand Crystal Ballroom is the crown jewel of Royal Celebrations. This magnificent AC banquet hall features imported Italian marble floors, hand-crafted crystal chandeliers from Vienna, and state-of-the-art acoustics. The hall's design draws inspiration from European palaces, creating an atmosphere of timeless elegance perfect for grand weddings and prestigious corporate events.",
    location: "Main Building, Ground Floor",
    image: heroBanquet,
    gallery: [heroBanquet, venueBanquet, venueMini],
    seatingCapacity: 1200,
    floatingCapacity: 1500,
    priceRange: { min: 250000, max: 500000, unit: "per event" },
    weekdayPrice: 250000,
    weekendPrice: 400000,
    isAC: true,
    isIndoor: true,
    parking: 300,
    rooms: 12,
    amenities: [
      "Central AC",
      "Crystal Chandeliers",
      "Premium Sound System",
      "LED Wall",
      "Bridal Suite",
      "VIP Green Rooms",
      "Backup Generator",
      "Valet Parking",
      "Wheelchair Access",
      "Private Elevators"
    ],
    eventTypes: ["Wedding", "Reception", "Sangeet", "Corporate Events", "Award Ceremonies"],
    cateringOptions: ["Vegetarian", "Non-Vegetarian", "Jain", "Multi-Cuisine", "Live Counters"],
    decorThemes: ["Royal Traditional", "Contemporary Minimal", "Floral Paradise", "Crystal Elegance"],
    rules: [
      "Timings: 10 AM - 12 AM",
      "DJ/Music allowed until 10 PM",
      "Alcohol served in designated areas only",
      "Outside catering not permitted",
      "Advance booking required: 3 months minimum"
    ],
    nearbyLandmarks: ["City Convention Center (2km)", "Metro Station (500m)", "International Airport (15km)"],
    rating: 4.9,
    reviewCount: 245,
    featured: true
  },
  {
    id: "2",
    slug: "emerald-gardens-lawn",
    name: "Emerald Gardens Lawn",
    type: "lawn",
    tagline: "Open-Air Splendor Under the Stars",
    description: "A stunning 30,000 sq ft manicured lawn perfect for grand outdoor celebrations with capacity for 600 guests.",
    fullDescription: "Emerald Gardens Lawn offers a breathtaking outdoor venue spread across 30,000 square feet of lush, manicured greenery. Surrounded by ancient trees and flowering gardens, this space transforms into a magical setting as the sun sets and string lights illuminate the night sky. Perfect for couples who dream of an enchanting open-air celebration.",
    location: "East Wing Gardens",
    image: venueLawn,
    gallery: [venueLawn, venuePoolside, venueTerrace],
    seatingCapacity: 600,
    floatingCapacity: 800,
    priceRange: { min: 180000, max: 350000, unit: "per event" },
    weekdayPrice: 180000,
    weekendPrice: 280000,
    isAC: false,
    isIndoor: false,
    parking: 200,
    rooms: 6,
    amenities: [
      "Fairy Light Canopy",
      "Mandap Structure",
      "Premium Landscaping",
      "Outdoor Sound System",
      "Portable AC Tents",
      "Garden Furniture",
      "Water Features",
      "Fire Safety System"
    ],
    eventTypes: ["Wedding Ceremony", "Mehendi", "Sangeet", "Cocktail Party", "Garden Reception"],
    cateringOptions: ["Vegetarian", "Non-Vegetarian", "BBQ Stations", "Live Counters"],
    decorThemes: ["Garden Romance", "Bohemian Dreams", "Traditional Mandap", "Fairy Tale Magic"],
    rules: [
      "Timings: 4 PM - 11 PM",
      "Music/DJ until 10 PM",
      "Weather backup available (Crystal Hall)",
      "No fire crackers",
      "Advance booking: 2 months minimum"
    ],
    nearbyLandmarks: ["Heritage Temple (1km)", "Lake View Point (3km)"],
    rating: 4.8,
    reviewCount: 189,
    featured: true
  },
  {
    id: "3",
    slug: "sapphire-banquet-hall",
    name: "Sapphire Banquet Hall",
    type: "banquet",
    tagline: "Intimate Elegance for Special Moments",
    description: "An elegant AC banquet space ideal for intimate gatherings of up to 300 guests with premium amenities.",
    fullDescription: "Sapphire Banquet Hall brings together intimate luxury and modern convenience. This beautifully appointed space features rich wood paneling, ambient lighting, and a sophisticated color palette that creates warmth and elegance. Ideal for intimate weddings, engagement ceremonies, and private celebrations where every detail matters.",
    location: "West Building, First Floor",
    image: venueBanquet,
    gallery: [venueBanquet, heroBanquet, venueMini],
    seatingCapacity: 300,
    floatingCapacity: 400,
    priceRange: { min: 80000, max: 150000, unit: "per event" },
    weekdayPrice: 80000,
    weekendPrice: 120000,
    isAC: true,
    isIndoor: true,
    parking: 80,
    rooms: 4,
    amenities: [
      "Central AC",
      "Premium Sound System",
      "Stage with LED Backdrop",
      "Green Room",
      "Private Entrance",
      "Elevator Access"
    ],
    eventTypes: ["Engagement", "Small Wedding", "Anniversary", "Birthday Celebration", "Corporate Meeting"],
    cateringOptions: ["Vegetarian", "Non-Vegetarian", "Jain"],
    decorThemes: ["Modern Minimal", "Classic Elegance", "Floral Delight"],
    rules: [
      "Timings: 10 AM - 11 PM",
      "DJ until 10 PM",
      "In-house catering only",
      "Advance booking: 1 month minimum"
    ],
    nearbyLandmarks: ["Shopping Mall (1km)", "Metro Station (800m)"],
    rating: 4.7,
    reviewCount: 156,
    featured: true
  },
  {
    id: "4",
    slug: "pearl-mini-hall",
    name: "Pearl Mini Hall",
    type: "mini-hall",
    tagline: "Perfect for Precious Beginnings",
    description: "A cozy AC mini hall designed for intimate ceremonies accommodating up to 150 guests.",
    fullDescription: "Pearl Mini Hall is designed for those who believe in the beauty of intimate celebrations. With its warm lighting, elegant interiors, and attention to detail, this space creates the perfect backdrop for engagement ceremonies, roka functions, and small family gatherings. Every corner is thoughtfully designed to photograph beautifully.",
    location: "Main Building, Second Floor",
    image: venueMini,
    gallery: [venueMini, venueBanquet, heroBanquet],
    seatingCapacity: 150,
    floatingCapacity: 200,
    priceRange: { min: 40000, max: 80000, unit: "per event" },
    weekdayPrice: 40000,
    weekendPrice: 60000,
    isAC: true,
    isIndoor: true,
    parking: 40,
    rooms: 2,
    amenities: [
      "Central AC",
      "Sound System",
      "Decorative Lighting",
      "Changing Room",
      "Elevator Access"
    ],
    eventTypes: ["Engagement", "Roka", "Baby Shower", "Birthday", "Anniversary"],
    cateringOptions: ["Vegetarian", "Non-Vegetarian"],
    decorThemes: ["Floral", "Traditional", "Contemporary"],
    rules: [
      "Timings: 10 AM - 10 PM",
      "Light music only",
      "In-house catering",
      "Advance booking: 2 weeks minimum"
    ],
    nearbyLandmarks: ["Temple (500m)", "Hospital (2km)"],
    rating: 4.6,
    reviewCount: 98,
    featured: false
  },
  {
    id: "5",
    slug: "skyline-terrace",
    name: "Skyline Terrace",
    type: "terrace",
    tagline: "Celebrate Above the City Lights",
    description: "A stunning rooftop venue with panoramic city views, perfect for cocktail parties and receptions for 300 guests.",
    fullDescription: "Skyline Terrace offers a breathtaking rooftop experience with 360-degree views of the city skyline. As the sun sets and city lights begin to sparkle, this venue transforms into a magical setting for cocktail receptions, engagement parties, and intimate celebrations. The modern design with ambient lighting creates an unforgettable atmosphere.",
    location: "Tower Building, Rooftop",
    image: venueTerrace,
    gallery: [venueTerrace, venuePoolside, venueLawn],
    seatingCapacity: 300,
    floatingCapacity: 450,
    priceRange: { min: 120000, max: 220000, unit: "per event" },
    weekdayPrice: 120000,
    weekendPrice: 180000,
    isAC: false,
    isIndoor: false,
    parking: 100,
    rooms: 3,
    amenities: [
      "City View",
      "Lounge Seating",
      "Bar Counter",
      "Ambient Lighting",
      "Sound System",
      "Covered Sections"
    ],
    eventTypes: ["Cocktail Party", "Reception", "Engagement", "Corporate Mixer", "New Year Celebration"],
    cateringOptions: ["Vegetarian", "Non-Vegetarian", "Continental", "Oriental"],
    decorThemes: ["Urban Chic", "Starlight Romance", "Modern Minimal"],
    rules: [
      "Timings: 6 PM - 11 PM",
      "Music until 10 PM",
      "Weather dependent",
      "Advance booking: 1 month minimum"
    ],
    nearbyLandmarks: ["City Center (1km)", "5-Star Hotels (500m)"],
    rating: 4.8,
    reviewCount: 124,
    featured: true
  },
  {
    id: "6",
    slug: "azure-poolside",
    name: "Azure Poolside Venue",
    type: "poolside",
    tagline: "Where Luxury Meets Tranquility",
    description: "An exclusive poolside venue with cabanas and ambient lighting for sophisticated evening celebrations with 250 guests.",
    fullDescription: "Azure Poolside Venue combines the serenity of water with the vibrancy of celebration. The stunning infinity pool is surrounded by elegant cabanas, tropical landscaping, and premium lounge areas. As night falls, underwater lights and floating candles create a magical reflection that guests will remember forever.",
    location: "Resort Wing",
    image: venuePoolside,
    gallery: [venuePoolside, venueTerrace, venueLawn],
    seatingCapacity: 250,
    floatingCapacity: 350,
    priceRange: { min: 150000, max: 280000, unit: "per event" },
    weekdayPrice: 150000,
    weekendPrice: 220000,
    isAC: false,
    isIndoor: false,
    parking: 80,
    rooms: 4,
    amenities: [
      "Infinity Pool",
      "Cabanas",
      "Poolside Bar",
      "Ambient Lighting",
      "Lounge Furniture",
      "Sound System",
      "Pool Safety Team"
    ],
    eventTypes: ["Cocktail Party", "Reception", "Sangeet", "Pool Party", "Destination Wedding"],
    cateringOptions: ["Vegetarian", "Non-Vegetarian", "Mediterranean", "Asian Fusion"],
    decorThemes: ["Tropical Paradise", "Romantic Evening", "Beach Vibes"],
    rules: [
      "Timings: 5 PM - 11 PM",
      "No diving in pool during events",
      "Music until 10 PM",
      "Advance booking: 2 months minimum"
    ],
    nearbyLandmarks: ["Beach (5km)", "Resort District (2km)"],
    rating: 4.9,
    reviewCount: 87,
    featured: true
  }
];

export const getVenueBySlug = (slug: string): Venue | undefined => {
  return venues.find(venue => venue.slug === slug);
};

export const getFeaturedVenues = (): Venue[] => {
  return venues.filter(venue => venue.featured);
};

export const getVenuesByType = (type: Venue["type"]): Venue[] => {
  return venues.filter(venue => venue.type === type);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
};
