// WhatsApp Configuration
export const WHATSAPP_NUMBER = "919839591207";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const getWhatsAppLink = (message?: string) => {
  const encodedMessage = message ? `?text=${encodeURIComponent(message)}` : "";
  return `${WHATSAPP_BASE_URL}${encodedMessage}`;
};

export const getVenueEnquiryMessage = (venueName: string, date?: string, guests?: number) => {
  let message = `Hi, I want to book a visit for ${venueName}.`;
  if (date) message += ` My preferred date is ${date}.`;
  if (guests) message += ` Expected guests: ${guests}.`;
  message += " Please share pricing and availability.";
  return message;
};

export const getGeneralEnquiryMessage = () => {
  return "Hello! I would like to know more about your venues and available dates. Please share details.";
};

// Brand Configuration
export const BRAND = {
  name: "Royal Celebrations",
  tagline: "Where Dreams Begin",
  phone: "+91 98395 91207",
  email: "info@royalcelebrations.com",
  address: "123 Heritage Lane, Jubilee Hills, Hyderabad - 500033",
  googleRating: 4.8,
  eventsHosted: 500,
  yearsExperience: 12,
};

// Social Links
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/royalcelebrations",
  facebook: "https://facebook.com/royalcelebrations",
  youtube: "https://youtube.com/royalcelebrations",
};
