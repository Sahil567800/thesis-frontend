
import { MessageCircle } from "lucide-react";
import { motion } from 'framer-motion'
export default function WhatsAppButton() {
  const phoneNumber = "919882273966";

  const message = "Hello! I would like to know more about your services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 3, repeat: Infinity, delay: 1 }}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex   gap-2 p-3 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A]"
    >
      <MessageCircle size={20} strokeWidth={2} /> <span className="text-sm">Chat with us</span>
    </motion.a>
  );
}


