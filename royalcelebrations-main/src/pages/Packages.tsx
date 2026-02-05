import { motion } from "framer-motion";
import { Check, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { packages, Package } from "@/lib/data/packages";
import { getWhatsAppLink } from "@/lib/config";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
};

const getTierColor = (tier: Package["tier"]) => {
  switch (tier) {
    case "silver":
      return "from-gray-400 to-gray-600";
    case "gold":
      return "from-yellow-500 to-amber-600";
    case "platinum":
      return "from-gray-300 to-gray-100";
    case "premium":
      return "from-primary to-primary-glow";
    default:
      return "from-primary to-primary-glow";
  }
};

const PackageCard = ({ pkg, index }: { pkg: Package; index: number }) => {
  const whatsappMessage = `Hi, I'm interested in the ${pkg.name} package. Please share more details and availability.`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`premium-card p-8 ${pkg.isPopular ? "package-popular" : ""}`}
    >
      {/* Header */}
      <div className="mb-6">
        <div
          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getTierColor(
            pkg.tier
          )} text-background mb-3`}
        >
          {pkg.tier.toUpperCase()}
        </div>
        <h3 className="text-2xl font-display font-bold text-foreground">
          {pkg.name}
        </h3>
        <p className="text-muted-foreground text-sm mt-2">{pkg.tagline}</p>
      </div>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-display font-bold text-primary">
            {formatPrice(pkg.price)}
          </span>
          <span className="text-muted-foreground text-sm">{pkg.priceUnit}</span>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3 mb-8">
        {pkg.features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-muted-foreground text-sm">{feature}</span>
          </div>
        ))}
      </div>

      {/* Add-ons */}
      {pkg.addOns.length > 0 && (
        <div className="mb-8 pt-6 border-t border-border">
          <p className="text-sm font-medium text-foreground mb-3">Optional Add-ons:</p>
          <div className="flex flex-wrap gap-2">
            {pkg.addOns.map((addon, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
              >
                {addon}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <a
        href={getWhatsAppLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full flex items-center justify-center gap-2 py-4 rounded-lg font-medium transition-all ${
          pkg.isPopular
            ? "btn-gold"
            : "btn-outline-gold"
        }`}
      >
        Get This Package
        <ArrowRight className="w-5 h-5" />
      </a>
    </motion.div>
  );
};

const Packages = () => {
  const weddingPackages = packages.filter((p) => p.category === "wedding");
  const otherPackages = packages.filter((p) => p.category !== "wedding");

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
              Packages
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mt-3">
              Curated Celebration Packages
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              From intimate gatherings to grand celebrations, find the perfect package
              tailored to your vision and budget
            </p>
          </motion.div>
        </div>
      </section>

      {/* Wedding Packages */}
      <section className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Wedding Packages
            </h2>
            <p className="text-muted-foreground mt-3">
              Comprehensive packages for your dream wedding
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {weddingPackages.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Packages */}
      <section className="py-20 bg-card">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              More Celebration Packages
            </h2>
            <p className="text-muted-foreground mt-3">
              Special packages for every occasion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPackages.map((pkg, index) => (
              <PackageCard key={pkg.id} pkg={pkg} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Custom Package CTA */}
      <section className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center max-w-3xl mx-auto"
          >
            <Star className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              Need a Custom Package?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Every celebration is unique. Let us create a bespoke package tailored
              to your specific requirements and vision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-gold">
                Request Custom Quote
              </Link>
              <a
                href={getWhatsAppLink("Hi, I need a custom package for my event. Please help me plan.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                Discuss on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Packages;
