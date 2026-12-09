import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

export default function CallToAction({
  headline = 'Ready for Your Next Journey?',
  description = 'Let Dlight Travel Mates make your journey comfortable and memorable.',
}) {
  const whatsappUrl = buildWhatsAppUrl(formatGeneralWhatsAppMessage());

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
          className="glass-card-strong relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-red/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-400 backdrop-blur-md">
              Plan Your Trip Across Kerala
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-300 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Link
                to="/booking"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-950/40 transition hover:bg-brand-red-dark sm:w-auto"
              >
                <span>Book Your Ride</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="glass-btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold sm:w-auto"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Contact Us</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-600/90 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/35 backdrop-blur-md transition hover:bg-emerald-600 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

