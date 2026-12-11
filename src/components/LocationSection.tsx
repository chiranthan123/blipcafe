import { motion, useReducedMotion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, Navigation, Phone, Wallet } from 'lucide-react';
import { BRAND } from '../data/cafeData';

export function LocationSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#0a0b10] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#fb923c]">
            Location &amp; Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            FIND YOUR WAY TO THE BLIP.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact & Details Panel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0f1016] p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#8b5cf6]/30 bg-[#8b5cf6]/15 text-[#c4b5fd]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Address
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {BRAND.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#f97316]/30 bg-[#f97316]/15 text-[#fdba74]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Phone
                  </h3>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-1.5 inline-block font-display text-lg font-semibold text-white transition-colors hover:text-[#a78bfa]"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>

              {/* Closing Time */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Hours
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-200 sm:text-base">
                    Closes at <span className="font-semibold text-white">{BRAND.closingTime}</span>{' '}
                    <span className="text-xs text-zinc-400">(as currently listed)</span>
                  </p>
                </div>
              </div>

              {/* Average Spending */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300">
                  <Wallet className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Average Spending &amp; Services
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-200 sm:text-base">{BRAND.spendingRange}</p>
                  <p className="mt-1 text-xs text-zinc-400">Dine-in • Takeaway</p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(139,92,246,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#f97316]/60 hover:bg-[#f97316]/10"
              >
                <Phone className="h-4 w-4 text-[#fb923c]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative min-h-[360px] overflow-hidden rounded-xl border border-white/10 bg-[#161822] lg:col-span-7 lg:min-h-[460px]"
          >
            <iframe
              title="Google Maps location for The Blip Cafe in Gubbalala, Bengaluru"
              src={BRAND.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 opacity-85 transition-opacity duration-300 hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg glass-panel px-4 py-2.5 text-xs text-zinc-300">
              <span>{BRAND.shortAddress}</span>
              <span className="font-mono text-[#a78bfa]">560109</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
