import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { GalleryImage, galleryImages } from "@/lib/data/gallery";
import { X } from "lucide-react";

interface GalleryGridProps {
  category?: GalleryImage["category"] | "all";
}

const categories = [
  { value: "all", label: "All" },
  { value: "wedding", label: "Weddings" },
  { value: "reception", label: "Reception" },
  { value: "engagement", label: "Engagement" },
  { value: "corporate", label: "Corporate" },
] as const;

export const GalleryGrid = ({ category: initialCategory = "all" }: GalleryGridProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "all") return galleryImages;
    return galleryImages.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`filter-btn ${selectedCategory === cat.value ? "active" : ""}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredImages.map((image, index) => (
          <motion.div
            key={image.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => setSelectedImage(image)}
            className="group cursor-pointer relative overflow-hidden rounded-xl aspect-[4/3]"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                View Image
              </span>
            </div>
            {/* Gold glow border on hover */}
            <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/50 group-hover:shadow-gold transition-all duration-300" />
          </motion.div>
        ))}
      </motion.div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </>
  );
};
