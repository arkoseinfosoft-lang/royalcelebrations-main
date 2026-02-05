import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Car, Snowflake, MapPin, MessageCircle } from "lucide-react";
import { Venue, formatPrice } from "@/lib/data/venues";
import { getWhatsAppLink, getVenueEnquiryMessage } from "@/lib/config";

interface VenueCardProps {
  venue: Venue;
  index?: number;
}

export const VenueCard = ({ venue, index = 0 }: VenueCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="premium-card overflow-hidden">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={venue.image}
            alt={venue.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
          
          {/* Featured Badge */}
          {venue.featured && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                Featured
              </span>
            </div>
          )}

          {/* Price Tag */}
          <div className="absolute bottom-4 left-4">
            <span className="price-tag">
              {formatPrice(venue.priceRange.min)} onwards
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
              {venue.name}
            </h3>
            <div className="flex items-center gap-1 mt-1 text-muted-foreground text-sm">
              <MapPin size={14} />
              <span>{venue.location}</span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm line-clamp-2">
            {venue.description}
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users size={14} className="text-primary" />
              <span>{venue.seatingCapacity} guests</span>
            </div>
            <div className="flex items-center gap-1">
              <Car size={14} className="text-primary" />
              <span>{venue.parking} cars</span>
            </div>
            {venue.isAC && (
              <div className="flex items-center gap-1">
                <Snowflake size={14} className="text-primary" />
                <span>AC</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <Link
              to={`/venues/${venue.slug}`}
              className="flex-1 btn-outline-gold text-center py-3 text-sm"
            >
              View Details
            </Link>
            <a
              href={getWhatsAppLink(getVenueEnquiryMessage(venue.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#25D366] text-white text-sm font-medium hover:bg-[#20BD5A] transition-colors"
            >
              <MessageCircle size={16} />
              Enquire
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
