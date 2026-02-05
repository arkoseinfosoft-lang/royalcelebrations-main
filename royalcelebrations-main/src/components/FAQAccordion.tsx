import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How far in advance should I book my venue?",
    answer: "For peak wedding season (October to February), we recommend booking 6-12 months in advance. For off-season events, 3-6 months is usually sufficient. Popular dates like weekends and auspicious dates get booked quickly."
  },
  {
    question: "What is included in the venue rental price?",
    answer: "Our venue rental includes the space, basic lighting, sound system, tables & chairs, parking, green rooms, and on-ground event coordination. Décor, catering, and additional services can be added through our packages or à la carte."
  },
  {
    question: "Can I bring my own caterer?",
    answer: "We have exclusive partnerships with premium caterers to maintain our quality standards. However, for certain dietary requirements or specialized cuisine, we can discuss arrangements with prior approval."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Full refund is available for cancellations made 90+ days before the event. 50% refund for 60-90 days notice. Cancellations within 60 days may forfeit the deposit, subject to rebooking possibilities."
  },
  {
    question: "Do you provide décor and event planning services?",
    answer: "Yes! We have an in-house décor team and partner with top event planners. Our packages include various décor tiers, or you can work with our recommended vendors for custom designs."
  },
  {
    question: "What are the timings for events?",
    answer: "Standard event timings vary by venue. Indoor venues typically allow 10 AM - 12 AM, while outdoor venues operate 4 PM - 11 PM. Extended hours can be arranged with prior approval and additional charges."
  },
  {
    question: "Is there on-site accommodation available?",
    answer: "Yes, we have luxury guest rooms available for booking. Depending on the venue and package, some rooms may be included. Additional rooms can be reserved at special rates for wedding parties."
  },
  {
    question: "What is the payment schedule?",
    answer: "Typically, we require 25% at booking confirmation, 50% one month before the event, and the remaining 25% one week prior. We accept bank transfers, cheques, and major credit cards."
  }
];

export const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
            Common Questions
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Everything you need to know about planning your celebration with us
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="premium-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-foreground font-medium pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-muted-foreground">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
