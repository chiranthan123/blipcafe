import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Gamepad2, Star, UtensilsCrossed } from 'lucide-react';
import { BRAND } from '../data/cafeData';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#07070a] pt-24 pb-16"
    >
      {/* Parallax Background Image */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/hero-lounge.jpg"
          alt="Illustrative concept visual of The Blip Cafe gaming lounge with PlayStation setups and ambient lighting"
          className="h-full w-full object-cover object-center opacity-55"
        />
        {/* Editorial Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a] via-[#07070a]/85 to-[#07070a]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-[#07070a]/75" />
      </motion.div>

      {/* Subtle Ambient Decorative Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 z-0 h-96 w-96 rounded-full bg-[#8b5cf6]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 z-0 h-80 w-80 rounded-full bg-[#f97316]/12 blur-[120px]"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Rating Indicator */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-lg glass-pill px-3.5 py-2 text-xs sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <span>{BRAND.rating}</span>
              <Star className="h-3.5 w-3.5 fill-[#f97316] text-[#f97316]" aria-hidden="true" />
            </span>
            <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
            <span className="text-zinc-300">{BRAND.reviewCount} Google Reviews</span>
            <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="hidden font-mono text-[11px] uppercase tracking-wider text-[#a78bfa] sm:inline-block">
              Gubbalala, Bengaluru
            </span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[5.25rem]"
          >
            <span className="block">YOUR GAME.</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-[#c4b5fd] to-[#a78bfa]">
              YOUR PEOPLE.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#fb923c]">
              YOUR PLACE.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            Level up your hangout experience. Discover gaming, racing, great food and unforgettable
            moments at The Blip Cafe.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#gaming"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#8b5cf6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(139,92,246,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7c3aed] hover:shadow-[0_0_36px_rgba(139,92,246,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              <Gamepad2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              <span>Explore Gaming</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#menu"
              className="group inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316]/60 hover:bg-[#f97316]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] sm:text-base"
            >
              <UtensilsCrossed className="h-4 w-4 text-[#fb923c] sm:h-5 sm:w-5" aria-hidden="true" />
              <span>Discover Our Menu</span>
            </a>
          </motion.div>

          {/* Subtle Metadata Strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:text-sm"
          >
            <div>
              <span className="font-mono uppercase tracking-wider text-zinc-500">Consoles: </span>
              <span className="text-zinc-200">PS4 • PS5 • Racing Simulators</span>
            </div>
            <div>
              <span className="font-mono uppercase tracking-wider text-zinc-500">Avg. Spend: </span>
              <span className="text-zinc-200">{BRAND.spendingRange}</span>
            </div>
            <div>
              <span className="font-mono uppercase tracking-wider text-zinc-500">Closes: </span>
              <span className="text-zinc-200">{BRAND.closingTime}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
