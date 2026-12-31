import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, PhoneCall } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import { ParallaxLayer } from './MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

export default function CallToAction({
  headline = 'Ready for Your Next Journey?',
  description = 'Let Dlight Travel Mates make your journey comfortable and memorable.',
}) {
  const whatsappUrl = buildWhatsAppUrl(formatGeneralWhatsAppMessage());

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Tilt3DCard maxTilt={3.5} glareOpacity={0.18} className="rounded-3xl">
          <motion.div
            data-route-stop="cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="glass-card-strong relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
          >
            <ParallaxLayer
              range={18}
              className="pointer-events-none absolute -right-24 -top-24"
            >
              <div className="h-64 w-64 rounded-full bg-brand-red/14 blur-3xl" aria-hidden="true" />
            </ParallaxLayer>
            <ParallaxLayer
              range={-18}
              className="pointer-events-none absolute -bottom-24 -left-24"
            >
              <div className="h-64 w-64 rounded-full bg-amber-300/22 blur-3xl" aria-hidden="true" />
            </ParallaxLayer>

            <div style={{ transform: 'translateZ(24px)' }} className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5A93C]">
                Plan Your Trip Across Kerala
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
                {headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-600 sm:text-lg">
                {description}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <Link
                  to="/booking"
                  className="cta-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 hover:bg-brand-red-dark sm:w-auto"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-700 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </Tilt3DCard>
      </div>
    </section>
  );
}
