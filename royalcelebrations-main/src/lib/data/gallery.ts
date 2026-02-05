import galleryWedding1 from "@/assets/gallery-wedding-1.jpg";
import galleryReception1 from "@/assets/gallery-reception-1.jpg";
import galleryCorporate1 from "@/assets/gallery-corporate-1.jpg";
import galleryEngagement1 from "@/assets/gallery-engagement-1.jpg";
import heroBanquet from "@/assets/hero-banquet.jpg";
import venueLawn from "@/assets/venue-lawn.jpg";
import venueBanquet from "@/assets/venue-banquet.jpg";
import venueTerrace from "@/assets/venue-terrace.jpg";
import venuePoolside from "@/assets/venue-poolside.jpg";
import venueMini from "@/assets/venue-mini.jpg";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "wedding" | "reception" | "engagement" | "corporate";
  featured: boolean;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: galleryWedding1,
    alt: "Grand Indian wedding ceremony with traditional mandap",
    category: "wedding",
    featured: true
  },
  {
    id: "2",
    src: galleryReception1,
    alt: "Elegant wedding reception with guests celebrating",
    category: "reception",
    featured: true
  },
  {
    id: "3",
    src: galleryCorporate1,
    alt: "Professional corporate conference event",
    category: "corporate",
    featured: true
  },
  {
    id: "4",
    src: galleryEngagement1,
    alt: "Intimate engagement ceremony with couple",
    category: "engagement",
    featured: true
  },
  {
    id: "5",
    src: heroBanquet,
    alt: "Luxury banquet hall setup for wedding",
    category: "wedding",
    featured: false
  },
  {
    id: "6",
    src: venueLawn,
    alt: "Beautiful outdoor lawn wedding setup",
    category: "wedding",
    featured: false
  },
  {
    id: "7",
    src: venueBanquet,
    alt: "Crystal ballroom reception setup",
    category: "reception",
    featured: false
  },
  {
    id: "8",
    src: venueTerrace,
    alt: "Skyline terrace evening event",
    category: "reception",
    featured: false
  },
  {
    id: "9",
    src: venuePoolside,
    alt: "Poolside celebration venue",
    category: "reception",
    featured: false
  },
  {
    id: "10",
    src: venueMini,
    alt: "Intimate engagement venue setup",
    category: "engagement",
    featured: false
  }
];

export const getGalleryByCategory = (category: GalleryImage["category"]): GalleryImage[] => {
  return galleryImages.filter(img => img.category === category);
};

export const getFeaturedGallery = (): GalleryImage[] => {
  return galleryImages.filter(img => img.featured);
};
