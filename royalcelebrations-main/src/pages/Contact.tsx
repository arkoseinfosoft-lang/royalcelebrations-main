import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { BRAND, getWhatsAppLink, getGeneralEnquiryMessage } from "@/lib/config";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: BRAND.address,
    action: null,
  },
  {
    icon: Phone,
    title: "Call Us",
    content: BRAND.phone,
    action: `tel:${BRAND.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    content: BRAND.email,
    action: `mailto:${BRAND.email}`,
  },
  {
    icon: Clock,
    title: "Office Hours",
    content: "Mon - Sat: 10 AM - 8 PM\nSunday: By Appointment",
    action: null,
  },
];

const Contact = () => {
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
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mt-3">
              Book Your Celebration
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Ready to start planning? Reach out to us and let's bring your
              vision to life. We respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Priority CTA */}
      <section className="py-12 bg-[#25D366]/10 border-b border-[#25D366]/20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-10 h-10 text-[#25D366]" />
              <div>
                <p className="text-foreground font-semibold text-lg">
                  Prefer WhatsApp?
                </p>
                <p className="text-muted-foreground text-sm">
                  Get instant responses on WhatsApp
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppLink(getGeneralEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg bg-[#25D366] text-white font-medium hover:bg-[#20BD5A] transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Chat with Us Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Contact Information
                </h2>
              </motion.div>

              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-semibold mb-1">
                        {info.title}
                      </h3>
                      {info.action ? (
                        <a
                          href={info.action}
                          className="text-muted-foreground hover:text-primary transition-colors whitespace-pre-line"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground whitespace-pre-line">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-6"
              >
                <h3 className="text-foreground font-semibold mb-4">
                  Find Us on Map
                </h3>
                <div className="aspect-video rounded-lg bg-background border border-border flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm">
                      Interactive map coming soon
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Enquiry Form
                </h2>
                <BookingForm />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-16 bg-card border-t border-border">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Have Questions?
            </h2>
            <p className="text-muted-foreground mb-6">
              Check our frequently asked questions for quick answers about
              bookings, pricing, and policies.
            </p>
            <a href="/#faq" className="btn-outline-gold inline-block">
              View FAQs
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
