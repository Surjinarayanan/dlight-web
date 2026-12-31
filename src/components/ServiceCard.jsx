import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import { ParallaxImage } from './MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';

export default function ServiceCard({ service, index = 0 }) {
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <Tilt3DCard maxTilt={6} glareOpacity={0.22} className="h-full rounded-2xl">
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5, delay: index * 0.06, ease: LUXURY_EASE }}
        className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#07090F]">
          <ParallaxImage
            src={service.image}
            alt={service.alt}
            className="h-full w-full"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
            range={14}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B101D] to-transparent opacity-85 transition-opacity group-hover:opacity-95"
            aria-hidden="true"
          />
          <span
            style={{ transform: 'translateZ(28px)' }}
            className="absolute left-4 top-4 rounded-lg border border-white/20 bg-[#07090F]/80 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-[#E5A93C] backdrop-blur-md"
          >
            {numberLabel}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3
            style={{ transform: 'translateZ(18px)' }}
            className="font-display text-xl font-bold text-charcoal-900 transition-colors group-hover:text-brand-red"
          >
            {service.title}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-600">
            {service.shortDescription}
          </p>

          <div
            style={{ transform: 'translateZ(22px)' }}
            className="mt-5 border-t border-white/10 pt-4"
          >
            <Link
              to={`/vehicles?category=${encodeURIComponent(service.categoryFilter)}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red transition-colors hover:text-brand-red-dark"
            >
              <span>Explore Service</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </div>

        {/* Subtle sliding red accent underline on hover */}
        <span
          className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand-red transition-all duration-300 group-hover:w-full"
          aria-hidden="true"
        />
      </motion.article>
    </Tilt3DCard>
  );
}
