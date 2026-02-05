import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ChevronDown, Star, Users, Calendar, Award, 
  Sparkles, Utensils, Music, Camera, ArrowRight,
  Building, Trees, PartyPopper
} from "lucide-react";
import { VenueCard } from "@/components/VenueCard";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { getFeaturedVenues } from "@/lib/data/venues";
import { BRAND, getWhatsAppLink, getGeneralEnquiryMessage } from "@/lib/config";
import heroBanquet from "@/assets/hero-banquet.jpg";
import venueLawn from "@/assets/venue-lawn.jpg";
import venueBanquet from "@/assets/venue-banquet.jpg";
import venueMini from "@/assets/venue-mini.jpg";
import galleryWedding1 from "@/assets/gallery-wedding-1.jpg";
import galleryReception1 from "@/assets/gallery-reception-1.jpg";
import galleryEngagement1 from "@/assets/gallery-engagement-1.jpg";

const featuredVenues = getFeaturedVenues();

const venueTypes = [
  {
    icon: Building,
    title: "Grand Banquet Halls",
    description: "Luxurious indoor spaces with crystal chandeliers for up to 1200 guests",
    image: venueBanquet,
    link: "/venues?type=banquet"
  },
  {
    icon: Trees,
    title: "Manicured Lawns",
    description: "Beautiful outdoor venues perfect for open-air celebrations under the stars",
    image: venueLawn,
    link: "/venues?type=lawn"
  },
  {
    icon: PartyPopper,
    title: "Intimate Halls",
    description: "Cozy spaces designed for smaller gatherings and private celebrations",
    image: venueMini,
    link: "/venues?type=mini-hall"
  }
];

const whyChooseUs = [
  {
    icon: Sparkles,
    title: "Bespoke Décor",
    description: "Custom-designed themes crafted by award-winning decorators"
  },
  {
    icon: Utensils,
    title: "Gourmet Catering",
    description: "Multi-cuisine menus with live counters and personalized menus"
  },
  {
    icon: Music,
    title: "Entertainment",
    description: "Premium sound, DJ, live bands, and choreography services"
  },
  {
    icon: Camera,
    title: "Cinematic Coverage",
    description: "Professional photography and cinematic videography teams"
  }
];

const galleryTeaser = [
  { src: galleryWedding1, alt: "Wedding ceremony" },
  { src: galleryReception1, alt: "Reception celebration" },
  { src: galleryEngagement1, alt: "Engagement party" },
];

const Index = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroBanquet}
            alt="Luxury wedding venue"
            className="w-full h-full object-cover"
          />
          <div className="hero-gradient absolute inset-0" />
        </div>

        {/* Radial Gold Glow */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ background: "var(--gradient-radial-gold)" }}
        />

        {/* Content */}
        <div className="relative z-10 section-container text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block text-primary text-sm font-medium tracking-[0.3em] uppercase mb-6"
            >
              Premium Wedding & Event Venues
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl font-display font-bold text-foreground leading-tight mb-6"
            >
              Celebrate Your Forever
              <br />
              <span className="text-gold-glow">in Grandeur</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
            >
              Marriage Hall • Banquet • Lawn • Catering • Décor
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/venues" className="btn-gold text-lg">
                Explore Venues
              </Link>
              <Link to="/contact" className="btn-outline-gold text-lg">
                Book a Visit
              </Link>
              <a
                href={getWhatsAppLink(getGeneralEnquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-lg bg-[#25D366] text-white font-medium hover:bg-[#20BD5A] transition-colors text-lg"
              >
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-8 mt-16"
          >
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-primary text-primary" />
              <span className="text-foreground font-semibold">{BRAND.googleRating}</span>
              <span className="text-muted-foreground">Google Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-foreground font-semibold">{BRAND.eventsHosted}+</span>
              <span className="text-muted-foreground">Events Hosted</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span className="text-foreground font-semibold">{BRAND.yearsExperience}+</span>
              <span className="text-muted-foreground">Years Experience</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="scroll-indicator text-muted-foreground"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </motion.div>
      </section>

      {/* Venue Types Section */}
      <section className="py-24 bg-gradient-dark">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Our Venues
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
              Spaces for Every Celebration
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              From grand ballrooms to enchanting gardens, find the perfect backdrop for your special day
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {venueTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Link to={type.link} className="group block">
                  <div className="glass-card-hover overflow-hidden">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={type.image}
                        alt={type.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                      <type.icon className="absolute bottom-4 left-4 w-10 h-10 text-primary" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                        {type.title}
                      </h3>
                      <p className="text-muted-foreground mt-2 text-sm">
                        {type.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
              Experience Excellence
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Every celebration deserves perfection. Here's what sets us apart.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-background/50 border border-border hover:border-primary/30 transition-all"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Venues */}
      <section className="py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                Featured
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
                Our Signature Venues
              </h2>
            </div>
            <Link
              to="/venues"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-4 transition-all"
            >
              View All Venues
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVenues.slice(0, 6).map((venue, index) => (
              <VenueCard key={venue.id} venue={venue} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card border-y border-border">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Weddings Hosted" },
              { value: "12+", label: "Years of Excellence" },
              { value: "4.8★", label: "Google Rating" },
              { value: "6", label: "Premium Venues" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase">
              Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
              Moments We've Created
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryTeaser.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="image-zoom-container aspect-[4/3]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/gallery" className="btn-outline-gold inline-flex items-center gap-2">
              View Full Gallery
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* FAQ */}
      <FAQAccordion />

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial-gold opacity-30" />
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 md:p-16 text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Let us help you create memories that last a lifetime. Book a visit today and experience our venues firsthand.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-gold text-lg w-full sm:w-auto">
                Book a Visit
              </Link>
              <a
                href={getWhatsAppLink(getGeneralEnquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold text-lg w-full sm:w-auto"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
