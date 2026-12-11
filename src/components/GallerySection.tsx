import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/cafeData';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Gaming',
  'Racing',
  'Food & Drinks',
  'Cafe Atmosphere',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const showPrev = () => {
    if (currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[prevIdx]);
  };

  const showNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="gallery" className="relative border-t border-white/5 bg-[#0a0b10] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#fb923c]">
              Visual Showcase
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              INSIDE THE BLIP.
            </h2>
            <p className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#a78bfa]" aria-hidden="true" />
              <span>
                Illustrative concept &amp; stock visuals representing cafe offerings — not verified
                photos of the physical venue.
              </span>
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] sm:text-sm ${
                    active
                      ? 'bg-[#8b5cf6] text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]'
                      : 'border border-white/10 bg-[#0f1016] text-zinc-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric / Masonry-Inspired Grid */}
        <div className="mt-10 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => {
            const spanClass =
              item.aspect === 'wide'
                ? 'sm:col-span-2'
                : item.aspect === 'tall'
                  ? 'sm:row-span-2'
                  : '';

            return (
              <motion.button
                key={item.id}
                layout={!shouldReduceMotion}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative overflow-hidden rounded-xl border border-white/10 bg-[#161822] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] ${spanClass}`}
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070a]/90 via-[#07070a]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                <div className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#07070a]/70 text-zinc-300 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#c4b5fd]">
                    {item.category}
                  </span>
                  <p className="mt-0.5 font-display text-base font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0f1016] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 z-20 rounded-lg bg-black/70 p-2 text-zinc-300 backdrop-blur-sm transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative max-h-[72vh] w-full overflow-hidden bg-black">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.caption}
                  className="mx-auto max-h-[72vh] w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg bg-black/65 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-[#8b5cf6]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-black/65 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-[#8b5cf6]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:px-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#a78bfa]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {lightboxItem.title}
                  </h3>
                </div>
                <p className="text-xs text-zinc-400">{lightboxItem.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
