import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import GalleryGrid from '../components/GalleryGrid';
import { ParallaxLayer } from '../components/MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <SEO
        title="Gallery"
        description="Browse photographs of Dlight Travel Mates vehicles — Force Urbania, Force Travellers, Toyota Innova, Mahindra Thar Roxx bridal SUV, and scenic Kerala routes."
      />

      {/* Header */}
      <section className="surface-band-sky border-b border-white/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ParallaxLayer range={-12}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                <span className="h-0.5 w-6 bg-brand-red" />
                Visual Showcase
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-charcoal-950 sm:text-5xl">
                Vehicle &amp; Travel Gallery
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-600 sm:text-base">
                Explore our fleet styles and scenic Kerala journeys across misty highlands, coastal
                palm avenues, backwaters, and wedding celebrations.
              </p>
            </motion.div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div
              className="glass-panel inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5"
              role="tablist"
              aria-label="Filter gallery photos by category"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        className="absolute inset-0 rounded-xl bg-brand-red shadow-sm"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <p className="tabular-nums text-xs font-medium text-charcoal-500">
              Showing {filteredItems.length} photo{filteredItems.length === 1 ? '' : 's'} &middot;
              Click any image to expand
            </p>
          </div>

          <GalleryGrid items={filteredItems} />

          <div className="glass-card-strong mt-14 rounded-3xl p-8 text-center">
            <h2 className="font-display text-xl font-bold text-charcoal-900 sm:text-2xl">
              See a Vehicle Style That Fits Your Trip?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-charcoal-600">
              Share your pickup point, destination, and passenger count to receive an enquiry quote
              from our Kerala travel desk.
            </p>
            <Link
              to="/booking"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-red-dark"
            >
              Start Booking Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
