export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  eventType: string;
  venue: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priya & Arjun Sharma",
    role: "Wedding Couple",
    content: "Royal Celebrations made our wedding absolutely magical! The Grand Crystal Ballroom was beyond our dreams. Every detail was perfect, from the stunning décor to the impeccable service. Our guests are still talking about it!",
    rating: 5,
    eventType: "Wedding",
    venue: "Grand Crystal Ballroom",
    date: "December 2024"
  },
  {
    id: "2",
    name: "Meera Kapoor",
    role: "Mother of the Bride",
    content: "Planning my daughter's wedding felt overwhelming until we found Royal Celebrations. Their team handled everything with such grace and professionalism. The Emerald Gardens looked like a fairy tale come to life.",
    rating: 5,
    eventType: "Wedding",
    venue: "Emerald Gardens Lawn",
    date: "November 2024"
  },
  {
    id: "3",
    name: "Rajesh Gupta",
    role: "Corporate Client",
    content: "We've hosted three annual conferences at Royal Celebrations now. The facilities are world-class, the AV setup is flawless, and the catering consistently impresses our international delegates.",
    rating: 5,
    eventType: "Corporate Event",
    venue: "Sapphire Banquet Hall",
    date: "October 2024"
  },
  {
    id: "4",
    name: "Ananya & Vikram Reddy",
    role: "Engagement Couple",
    content: "Our engagement at the Skyline Terrace was incredibly romantic. The city lights backdrop, the elegant setup, and the attention to detail made it a night to remember. Highly recommend for intimate celebrations!",
    rating: 5,
    eventType: "Engagement",
    venue: "Skyline Terrace",
    date: "September 2024"
  },
  {
    id: "5",
    name: "The Mehta Family",
    role: "Anniversary Celebration",
    content: "We celebrated our parents' 50th anniversary at Pearl Mini Hall. The intimate setting was perfect, the staff was incredibly warm, and the food was exceptional. Thank you for making their day so special!",
    rating: 5,
    eventType: "Anniversary",
    venue: "Pearl Mini Hall",
    date: "August 2024"
  }
];
