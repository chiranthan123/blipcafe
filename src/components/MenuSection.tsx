import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone, Sparkles, Utensils, X } from 'lucide-react';
import { BRAND, MENU_ITEMS } from '../data/cafeData';

export function MenuSection() {
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="menu" className="relative bg-[#07070a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#a78bfa]">
              Food &amp; Beverage
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              POWER UP WITH GOOD FOOD.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-zinc-400 md:text-right sm:text-base">
              Dine-in or takeaway — pair your gaming session with guest-favorite snacks and chilled
              mocktails. Typical spend: <span className="text-zinc-200">{BRAND.spendingRange}</span>.
            </p>
            <button
              type="button"
              onClick={() => setMenuModalOpen(true)}
              className="group inline-flex items-center gap-2 rounded-lg border border-[#f97316]/50 bg-[#f97316]/10 px-5 py-2.5 text-sm font-semibold text-[#fdba74] transition-all duration-200 hover:bg-[#f97316] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
            >
              <span>Explore Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>

        {/* Menu Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : index * 0.08 }}
              className={`group flex flex-col overflow-hidden rounded-xl border bg-[#0f1016] transition-all duration-300 hover:-translate-y-1 ${
                item.featured
                  ? 'border-[#f97316]/40 shadow-[0_0_30px_rgba(249,115,22,0.08)]'
                  : 'border-white/10 hover:border-white/25'
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#161822]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1016] via-transparent to-transparent" />
                {item.featured && (
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded bg-[#f97316] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Popular Pick
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#a78bfa]">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Menu Highlights Modal */}
      <AnimatePresence>
        {menuModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-modal-title"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg rounded-xl p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setMenuModalOpen(false)}
                aria-label="Close menu details"
                className="absolute right-4 top-4 rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-400 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2.5 text-[#fb923c]">
                <Utensils className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  Known Menu Highlights
                </span>
              </div>

              <h3
                id="menu-modal-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                The Blip Cafe Kitchen
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Available for both <strong className="text-zinc-200">Dine-in</strong> and{' '}
                <strong className="text-zinc-200">Takeaway</strong>, with average spending around{' '}
                <strong className="text-zinc-200">{BRAND.spendingRange}</strong>.
              </p>

              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {MENU_ITEMS.map((item) => (
                  <li key={item.id} className="flex items-center justify-between py-3.5">
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-xs text-zinc-400">{item.category}</p>
                    </div>
                    <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                      Ask in-cafe
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8b5cf6] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c3aed]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {BRAND.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setMenuModalOpen(false)}
                  className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
