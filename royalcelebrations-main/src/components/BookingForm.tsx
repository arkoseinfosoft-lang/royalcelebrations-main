import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface FormData {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  guests: string;
  date: string;
  budget: string;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  guests: "",
  date: "",
  budget: "",
  message: "",
};

const eventTypes = [
  "Wedding",
  "Reception",
  "Engagement",
  "Sangeet / Mehendi",
  "Corporate Event",
  "Birthday / Anniversary",
  "Other",
];

const budgetRanges = [
  "Under ₹2 Lakhs",
  "₹2 - 5 Lakhs",
  "₹5 - 10 Lakhs",
  "₹10 - 20 Lakhs",
  "Above ₹20 Lakhs",
];

export const BookingForm = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Enquiry Submitted!",
      description: "Our team will contact you within 24 hours.",
    });

    setFormData(initialFormData);
    setIsSubmitting(false);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="glass-card p-8 space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="premium-input"
            placeholder="Enter your name"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="premium-input"
            placeholder="+91 98765 43210"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="premium-input"
            placeholder="your@email.com"
          />
        </div>

        {/* Event Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Event Type *
          </label>
          <select
            name="eventType"
            required
            value={formData.eventType}
            onChange={handleChange}
            className="premium-input"
          >
            <option value="">Select event type</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Expected Guests *
          </label>
          <input
            type="number"
            name="guests"
            required
            value={formData.guests}
            onChange={handleChange}
            className="premium-input"
            placeholder="e.g. 300"
            min="10"
            max="2000"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Preferred Date *
          </label>
          <input
            type="date"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="premium-input"
          />
        </div>

        {/* Budget */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">
            Budget Range
          </label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="premium-input"
          >
            <option value="">Select budget range</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-2">
            Additional Details
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="premium-input resize-none"
            placeholder="Tell us about your celebration, any specific requirements, or questions..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-gold w-full flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Submit Enquiry
          </>
        )}
      </button>

      <p className="text-center text-muted-foreground text-sm">
        By submitting, you agree to our privacy policy. We'll never share your information.
      </p>
    </motion.form>
  );
};
