import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Disc3, Gamepad2, Gauge } from 'lucide-react';
import { GAMING_ZONES } from '../data/cafeData';

const ZONE_ICONS = {
  ps5: Gamepad2,
  ps4: Disc3,
  'racing-sim': Gauge,
} as const;

export function GamingZoneSection() {
  const [activeId, setActiveId] = useState<string>(GAMING_ZONES[0].id);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="gaming"
      className="relative overflow-hidden border-y border-white/5 bg-[#0a0b10] bg-grid-pattern py-20 sm:py-28"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#8b5cf6]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#fb923c]">
              Gaming Zone
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              PICK YOUR NEXT ADVENTURE.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            From current-gen PlayStation 5 stations and classic PlayStation 4 setups to dedicated
            racing simulators, choose how you want to play.
          </p>
        </motion.div>

        {/* Large Interactive Visual Panels */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {GAMING_ZONES.map((zone, index) => {
            const Icon = ZONE_ICONS[zone.id as keyof typeof ZONE_ICONS] ?? Gamepad2;
            const isActive = activeId === zone.id;

            return (
              <motion.div
                key={zone.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : index * 0.1 }}
                onMouseEnter={() => setActiveId(zone.id)}
                onClick={() => setActiveId(zone.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(zone.id);
                  }
                }}
                aria-pressed={isActive}
                className={`group relative flex min-h-[380px] cursor-pointer flex-col justify-end overflow-hidden rounded-xl border transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] sm:min-h-[440px] ${
                  isActive
                    ? 'lg:col-span-6 border-[#8b5cf6]/50 shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
                    : 'lg:col-span-3 border-white/10 hover:border-white/25'
                }`}
              >
                {/* Background Image */}
                <img
                  src={zone.image}
                  alt={zone.imageAlt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out ${
                    isActive ? 'scale-105 opacity-70' : 'scale-100 opacity-45 group-hover:scale-105 group-hover:opacity-60'
                  }`}
                />

                {/* Gradient Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    zone.accent === 'purple'
                      ? 'bg-gradient-to-t from-[#07070a] via-[#07070a]/75 to-[#8b5cf6]/10'
                      : 'bg-gradient-to-t from-[#07070a] via-[#07070a]/75 to-[#f97316]/10'
                  }`}
                />

                {/* Top Badge */}
                <div className="relative z-10 mb-auto flex items-center justify-between p-6">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border backdrop-blur-md transition-colors ${
                      zone.accent === 'purple'
                        ? 'border-[#8b5cf6]/40 bg-[#8b5cf6]/20 text-[#c4b5fd]'
                        : 'border-[#f97316]/40 bg-[#f97316]/20 text-[#fdba74]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <span className="rounded-md glass-pill px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
                    {zone.eyebrow}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 p-6 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {zone.title}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed text-zinc-300 transition-all duration-300 sm:text-base ${
                      isActive ? 'opacity-100 max-h-40' : 'lg:opacity-80 lg:line-clamp-2'
                    }`}
                  >
                    {zone.description}
                  </p>

                  <ul
                    className={`mt-5 flex flex-wrap gap-2 transition-all duration-300 ${
                      isActive ? 'opacity-100' : 'lg:opacity-0 lg:h-0 lg:overflow-hidden lg:mt-0'
                    }`}
                  >
                    {zone.highlights.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#07070a]/75 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-sm"
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${
                            zone.accent === 'purple' ? 'text-[#a78bfa]' : 'text-[#fb923c]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
