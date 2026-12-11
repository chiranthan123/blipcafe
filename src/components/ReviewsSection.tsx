import { motion, useReducedMotion } from 'framer-motion';
import { MessageSquareQuote, Star } from 'lucide-react';
import { BRAND, REVIEW_THEMES } from '../data/cafeData';

export function ReviewsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="reviews" className="relative bg-[#07070a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Rating Banner */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-between gap-8 rounded-xl border border-white/10 bg-gradient-to-br from-[#0f1016] via-[#0f1016] to-[#8b5cf6]/10 p-6 sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#a78bfa]">
              Guest Feedback
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              THE EXPERIENCE SPEAKS.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Summaries below reflect recurring themes from guest reviews on Google — presented as
              paraphrased summaries rather than direct quotations.
            </p>
          </div>

          {/* Google Rating Scorebox */}
          <div className="flex shrink-0 items-center gap-5 rounded-xl border border-white/10 bg-[#07070a]/75 px-6 py-5 backdrop-blur-md">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold text-white sm:text-5xl">
                  {BRAND.rating}
                </span>
                <span className="font-mono text-lg text-zinc-400">/ 5</span>
              </div>
              <p className="mt-1 text-xs font-medium text-zinc-300">
                {BRAND.reviewCount} Google Reviews
              </p>
            </div>

            <div className="h-12 w-px bg-white/10" aria-hidden="true" />

            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-1" aria-label="4.8 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#f97316] text-[#f97316]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Google Rating
              </span>
            </div>
          </div>
        </motion.div>

        {/* Three Paraphrased Review Theme Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {REVIEW_THEMES.map((review, index) => (
            <motion.article
              key={review.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : index * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0f1016] p-6 transition-colors duration-300 hover:border-[#8b5cf6]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    <MessageSquareQuote className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
                    Paraphrased Summary
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-zinc-200">{review.summary}</p>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4">
                <span className="font-mono text-xs text-[#fb923c]">{review.highlightTag}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
