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
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#0C1322]/92 px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/50 ring-1 ring-white/10 backdrop-blur-xl transition-colors hover:border-emerald-400 hover:bg-emerald-600 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50 opacity-60" />
        <MessageCircle className="relative h-5 w-5 shrink-0 text-emerald-400 group-hover:text-white" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </motion.a>
  );
}
