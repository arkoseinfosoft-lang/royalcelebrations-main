import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Users, Snowflake, TreePine, Car } from "lucide-react";
import { VenueCard } from "@/components/VenueCard";
import { venues, Venue } from "@/lib/data/venues";

const capacityFilters = [
  { label: "All", min: 0, max: Infinity },
  { label: "Up to 150", min: 0, max: 150 },
  { label: "150 - 300", min: 150, max: 300 },
  { label: "300 - 600", min: 300, max: 600 },
  { label: "600+", min: 600, max: Infinity },
];

const typeFilters = [
  { label: "All Types", value: "all" },
  { label: "Banquet Hall", value: "banquet" },
  { label: "Lawn", value: "lawn" },
  { label: "Terrace", value: "terrace" },
  { label: "Poolside", value: "poolside" },
  { label: "Mini Hall", value: "mini-hall" },
];

const Venues = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCapacity, setSelectedCapacity] = useState(0);
  const [selectedType, setSelectedType] = useState("all");
  const [isAC, setIsAC] = useState<boolean | null>(null);
  const [isIndoor, setIsIndoor] = useState<boolean | null>(null);

  const filteredVenues = useMemo(() => {
    return venues.filter((venue) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          venue.name.toLowerCase().includes(query) ||
          venue.description.toLowerCase().includes(query) ||
          venue.type.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Capacity filter
      const capacityFilter = capacityFilters[selectedCapacity];
      if (
        venue.seatingCapacity < capacityFilter.min ||
        venue.seatingCapacity > capacityFilter.max
      ) {
        return false;
      }

      // Type filter
      if (selectedType !== "all" && venue.type !== selectedType) {
        return false;
      }

      // AC filter
      if (isAC !== null && venue.isAC !== isAC) {
        return false;
      }

      // Indoor/Outdoor filter
      if (isIndoor !== null && venue.isIndoor !== isIndoor) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedCapacity, selectedType, isAC, isIndoor]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCapacity(0);
    setSelectedType("all");
    setIsAC(null);
    setIsIndoor(null);
  };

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
              Discover
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mt-3">
              Our Venues
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Explore our collection of premium venues, each designed to create
              unforgettable celebrations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background sticky top-20 z-40 border-b border-border">
        <div className="section-container">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search venues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="premium-input pl-12"
              />
            </div>

            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="premium-input w-auto"
            >
              {typeFilters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>

            {/* Capacity Filter */}
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-muted-foreground" />
              <select
                value={selectedCapacity}
                onChange={(e) => setSelectedCapacity(Number(e.target.value))}
                className="premium-input w-auto"
              >
                {capacityFilters.map((filter, index) => (
                  <option key={index} value={index}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>

            {/* AC Filter */}
            <button
              onClick={() => setIsAC(isAC === true ? null : true)}
              className={`filter-btn flex items-center gap-2 ${isAC === true ? "active" : ""}`}
            >
              <Snowflake className="w-4 h-4" />
              AC
            </button>

            {/* Indoor Filter */}
            <button
              onClick={() => setIsIndoor(isIndoor === false ? null : false)}
              className={`filter-btn flex items-center gap-2 ${isIndoor === false ? "active" : ""}`}
            >
              <TreePine className="w-4 h-4" />
              Outdoor
            </button>

            {/* Clear Filters */}
            {(searchQuery || selectedCapacity !== 0 || selectedType !== "all" || isAC !== null || isIndoor !== null) && (
              <button
                onClick={clearFilters}
                className="text-sm text-primary hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Venue Grid */}
      <section className="py-12">
        <div className="section-container">
          {filteredVenues.length > 0 ? (
            <>
              <p className="text-muted-foreground mb-8">
                Showing {filteredVenues.length} venue{filteredVenues.length !== 1 ? "s" : ""}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredVenues.map((venue, index) => (
                  <VenueCard key={venue.id} venue={venue} index={index} />
                ))}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground text-lg mb-4">
                No venues match your criteria
              </p>
              <button
                onClick={clearFilters}
                className="btn-outline-gold"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Venues;
