import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  MapPin, Users, Car, Bed, Snowflake, Sun, Star,
  Check, Clock, Ban, MessageCircle, Calendar, ChevronLeft,
  ChevronRight, X
} from "lucide-react";
import { getVenueBySlug, formatPrice } from "@/lib/data/venues";
import { getWhatsAppLink, getVenueEnquiryMessage } from "@/lib/config";

const VenueDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const venue = getVenueBySlug(slug || "");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  if (!venue) {
    return <Navigate to="/venues" replace />;
  }

  const nextImage = () => {
    setSelectedImageIndex((prev) =>
      prev === venue.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? venue.gallery.length - 1 : prev - 1
    );
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-card border-b border-border py-4">
        <div className="section-container">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/venues" className="text-muted-foreground hover:text-foreground">
              Venues
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{venue.name}</span>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="py-8">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="lg:col-span-2 relative overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setShowLightbox(true)}
            >
              <img
                src={venue.gallery[selectedImageIndex]}
                alt={venue.name}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-4">
              {venue.gallery.slice(0, 3).map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`flex-1 overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImageIndex === index
                      ? "border-primary shadow-gold"
                      : "border-transparent hover:border-border"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${venue.name} view ${index + 1}`}
                    className="w-full h-24 lg:h-[156px] object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-8">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full capitalize">
                    {venue.type.replace("-", " ")}
                  </span>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="text-foreground font-medium">{venue.rating}</span>
                    <span className="text-muted-foreground">({venue.reviewCount} reviews)</span>
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                  {venue.name}
                </h1>
                <p className="text-xl text-primary mt-2">{venue.tagline}</p>
                <div className="flex items-center gap-2 mt-4 text-muted-foreground">
                  <MapPin className="w-5 h-5" />
                  <span>{venue.location}</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="stats-card">
                  <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{venue.seatingCapacity}</p>
                  <p className="text-sm text-muted-foreground">Seating</p>
                </div>
                <div className="stats-card">
                  <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{venue.floatingCapacity}</p>
                  <p className="text-sm text-muted-foreground">Floating</p>
                </div>
                <div className="stats-card">
                  <Bed className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{venue.rooms}</p>
                  <p className="text-sm text-muted-foreground">Rooms</p>
                </div>
                <div className="stats-card">
                  <Car className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{venue.parking}</p>
                  <p className="text-sm text-muted-foreground">Parking</p>
                </div>
              </div>

              {/* About */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  About This Venue
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {venue.fullDescription}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {venue.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border"
                    >
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Pricing
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="premium-card p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Weekday</h3>
                    <p className="text-3xl font-display font-bold text-primary">
                      {formatPrice(venue.weekdayPrice)}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Monday - Thursday</p>
                  </div>
                  <div className="premium-card p-6 border-primary">
                    <h3 className="text-lg font-semibold text-foreground mb-2">Weekend</h3>
                    <p className="text-3xl font-display font-bold text-primary">
                      {formatPrice(venue.weekendPrice)}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Friday - Sunday</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  * Prices are indicative and may vary based on requirements. Contact us for a custom quote.
                </p>
              </div>

              {/* Event Types */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Event Types
                </h2>
                <div className="flex flex-wrap gap-2">
                  {venue.eventTypes.map((type) => (
                    <span
                      key={type}
                      className="px-4 py-2 bg-secondary text-secondary-foreground text-sm rounded-full"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Catering */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Catering Options
                </h2>
                <div className="flex flex-wrap gap-2">
                  {venue.cateringOptions.map((option) => (
                    <span
                      key={option}
                      className="px-4 py-2 bg-primary/10 text-primary text-sm rounded-full"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>

              {/* Décor Themes */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Décor Themes Available
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {venue.decorThemes.map((theme) => (
                    <div
                      key={theme}
                      className="p-4 text-center rounded-lg bg-card border border-border hover:border-primary/50 transition-colors"
                    >
                      <span className="text-foreground text-sm">{theme}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rules */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Venue Policies
                </h2>
                <div className="space-y-3">
                  {venue.rules.map((rule, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby */}
              <div>
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Nearby Landmarks
                </h2>
                <div className="flex flex-wrap gap-3">
                  {venue.nearbyLandmarks.map((landmark) => (
                    <span
                      key={landmark}
                      className="px-4 py-2 bg-card border border-border text-muted-foreground text-sm rounded-lg"
                    >
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Booking Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-6 space-y-6"
                >
                  <div>
                    <p className="text-muted-foreground text-sm">Starting from</p>
                    <p className="text-3xl font-display font-bold text-primary">
                      {formatPrice(venue.priceRange.min)}
                    </p>
                    <p className="text-muted-foreground text-sm">onwards</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      {venue.isAC ? (
                        <Snowflake className="w-4 h-4 text-primary" />
                      ) : (
                        <Sun className="w-4 h-4 text-primary" />
                      )}
                      <span>{venue.isAC ? "AC" : "Non-AC"}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {venue.isIndoor ? "Indoor" : "Outdoor"}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Link
                      to="/contact"
                      className="btn-gold w-full flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-5 h-5" />
                      Book a Visit
                    </Link>
                    <a
                      href={getWhatsAppLink(getVenueEnquiryMessage(venue.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg bg-[#25D366] text-white font-medium hover:bg-[#20BD5A] transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      WhatsApp Enquire
                    </a>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    Quick response • No booking fees
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {showLightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm p-4"
          onClick={() => setShowLightbox(false)}
        >
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-6 right-6 p-2 text-foreground hover:text-primary transition-colors"
          >
            <X size={32} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-6 p-3 bg-card rounded-full hover:bg-primary/10 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <motion.img
            key={selectedImageIndex}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={venue.gallery[selectedImageIndex]}
            alt={venue.name}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-6 p-3 bg-card rounded-full hover:bg-primary/10 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default VenueDetail;
