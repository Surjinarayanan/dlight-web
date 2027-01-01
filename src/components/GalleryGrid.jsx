import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import { ParallaxColumn, ParallaxImage } from './MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';

export default function GalleryGrid({ items, columnsClassName }) {
  const [lightboxState, setLightboxState] = useState({ index: null, direction: 1 });

  const selectedIndex = lightboxState.index;
  const isOpen = selectedIndex !== null && items[selectedIndex];
  const currentItem = isOpen ? items[selectedIndex] : null;

  const handlePrev = useCallback(() => {
    setLightboxState((prev) => {
      if (prev.index === null) return prev;
      const nextIndex = prev.index === 0 ? items.length - 1 : prev.index - 1;
      return { index: nextIndex, direction: -1 };
    });
  }, [items.length]);

  const handleNext = useCallback(() => {
    setLightboxState((prev) => {
      if (prev.index === null) return prev;
      const nextIndex = prev.index === items.length - 1 ? 0 : prev.index + 1;
      return { index: nextIndex, direction: 1 };
    });
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxState({ index: null, direction: 1 });
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handlePrev, handleNext]);

  return (
    <>
      <div
        className={
          columnsClassName ||
          'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
        }
      >
        {items.map((item, index) => (
          <ParallaxColumn key={item.id} index={index} speed={14}>
            <Tilt3DCard maxTilt={5} glareOpacity={0.22} className="rounded-2xl">
              <motion.button
                type="button"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.2), ease: LUXURY_EASE }}
                onClick={() => setLightboxState({ index, direction: 1 })}
                className="glass-card group relative aspect-[16/10] w-full overflow-hidden rounded-2xl text-left focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2"
                aria-label={`Open photo: ${item.title}`}
              >
                <ParallaxImage
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  range={16}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090F]/92 via-[#07090F]/30 to-transparent opacity-85 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100" />

                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B101D]/85 text-white opacity-90 shadow-md backdrop-blur-md transition-all duration-300 sm:scale-75 sm:opacity-0 sm:group-hover:scale-100 sm:group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </div>

                <div
                  style={{ transform: 'translateZ(20px)' }}
                  className="absolute inset-x-0 bottom-0 p-4 text-white transition-all duration-300 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
                >
                  <span className="inline-block rounded-md bg-brand-red px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold sm:text-base">
                    {item.title}
                  </h3>
                  {item.location && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-charcoal-200">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  )}
                </div>
              </motion.button>
            </Tilt3DCard>
          </ParallaxColumn>
        ))}
      </div>

      {/* Lightbox Modal with directional slide transition */}
      <AnimatePresence>
        {isOpen && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060A]/94 p-4 backdrop-blur-lg sm:p-6"
            onClick={() => setLightboxState({ index: null, direction: 1 })}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-[#0B101D]/96 shadow-2xl ring-1 ring-white/15 backdrop-blur-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-brand-red px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {currentItem.category}
                  </span>
                  <span className="tabular-nums text-xs font-medium text-charcoal-300">
                    {selectedIndex + 1} / {items.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxState({ index: null, direction: 1 })}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
                  aria-label="Close lightbox"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image Area */}
              <div className="relative flex h-[54vh] min-h-[280px] items-center justify-center overflow-hidden bg-black sm:h-[66vh]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={currentItem.id}
                    src={currentItem.src}
                    alt={currentItem.alt}
                    initial={{ opacity: 0, x: lightboxState.direction * 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: lightboxState.direction * -30 }}
                    transition={{ duration: 0.26, ease: LUXURY_EASE }}
                    className="max-h-full w-full object-contain"
                  />
                </AnimatePresence>

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B101D]/85 text-white ring-1 ring-white/20 backdrop-blur-md transition hover:scale-105 hover:bg-brand-red"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B101D]/85 text-white ring-1 ring-white/20 backdrop-blur-md transition hover:scale-105 hover:bg-brand-red"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <div>
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    {currentItem.title}
                  </h3>
                  {currentItem.location && (
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-charcoal-300">
                      <MapPin className="h-3.5 w-3.5 text-brand-red" />
                      <span>{currentItem.location}</span>
                    </p>
                  )}
                </div>
                <p className="text-xs text-charcoal-400">
                  Use arrow keys or buttons to navigate
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
