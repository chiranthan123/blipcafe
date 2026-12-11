import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, EXPERIENCE_CARDS } from '../data/cafeData';

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative bg-[#07070a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#a78bfa]">
              Experience The Blip
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              MORE THAN JUST A CAFE.
            </h2>
          </div>

          <div className="max-w-md space-y-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
            <p>
              Built for Bengaluru&apos;s gamers and hangout crews — combining PlayStation setups,
              racing simulators, dine-in &amp; takeaway bites, and an inviting lounge atmosphere.
            </p>
            <p className="font-mono text-xs text-zinc-500">
              Average spend: <span className="text-zinc-300">{BRAND.spendingRange}</span>
            </p>
          </div>
        </motion.div>

        {/* Four Experience Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : index * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f1016] transition-colors duration-300 hover:border-white/25"
            >
              {/* Card Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#161822]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1016] via-[#0f1016]/20 to-transparent" />
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span className="rounded bg-[#07070a]/80 px-2 py-1 font-mono text-[11px] font-semibold text-zinc-200 backdrop-blur-sm">
                    {card.number}
                  </span>
                  <span
                    className={`rounded px-2 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm ${
                      card.accent === 'purple'
                        ? 'bg-[#8b5cf6]/25 text-[#c4b5fd] border border-[#8b5cf6]/30'
                        : 'bg-[#f97316]/25 text-[#fdba74] border border-[#f97316]/30'
                    }`}
                  >
                    {card.tag}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-[#c4b5fd]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{card.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs font-medium text-zinc-500">
                  <span>The Blip Experience</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
