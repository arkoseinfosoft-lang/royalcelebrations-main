import { MessageCircle } from "lucide-react";
import { getWhatsAppLink, getGeneralEnquiryMessage } from "@/lib/config";
import { motion } from "framer-motion";

export const WhatsAppButton = () => {
  return (
    <motion.a
      href={getWhatsAppLink(getGeneralEnquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} className="text-white" />
    </motion.a>
  );
};
