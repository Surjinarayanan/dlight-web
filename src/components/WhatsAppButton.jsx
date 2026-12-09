import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { LUXURY_EASE } from '../utils/motion';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const href = buildWhatsAppUrl(formatGeneralWhatsAppMessage());

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Dlight Travel Mates on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.45, ease: LUXURY_EASE }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-300/35 bg-emerald-600/90 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-950/40 backdrop-blur-md transition-colors hover:bg-emerald-600 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-60" />
        <MessageCircle className="relative h-5 w-5 shrink-0" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </motion.a>
  );
}
