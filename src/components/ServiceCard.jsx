import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LUXURY_EASE } from '../utils/motion';

export default function ServiceCard({ service, index = 0 }) {
  const numberLabel = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: LUXURY_EASE }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-charcoal-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-charcoal-300 hover:shadow-xl hover:shadow-charcoal-950/8"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-100">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal-950/60 to-transparent opacity-75 transition-opacity group-hover:opacity-90"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-lg bg-charcoal-950/75 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-white backdrop-blur-md">
          {numberLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-charcoal-900 transition-colors group-hover:text-brand-red">
          {service.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-600">
          {service.shortDescription}
        </p>

        <div className="mt-5 border-t border-charcoal-100 pt-4">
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
  );
}
