import { motion } from "framer-motion";
import { GalleryGrid } from "@/components/GalleryGrid";

const Gallery = () => {
  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <section className="py-16 bg-card border-b border-border">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Our Work
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mt-3">
              Gallery
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A visual journey through the celebrations we've had the honor to host.
              Every image tells a story of joy, love, and unforgettable moments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="section-container">
          <GalleryGrid />
        </div>
      </section>

      {/* Video Placeholder */}
      <section className="py-16 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Cinematic Reels
            </h2>
            <p className="text-muted-foreground mt-3">
              Watch highlights from our most memorable celebrations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="aspect-video rounded-xl bg-background border border-border flex items-center justify-center group cursor-pointer hover:border-primary/50 transition-all"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                    <svg
                      className="w-8 h-8 text-primary ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-muted-foreground text-sm">Video Coming Soon</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
