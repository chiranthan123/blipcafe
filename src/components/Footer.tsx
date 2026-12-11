import { MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/cafeData';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Gaming', href: '#gaming' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050508] py-14 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#8b5cf6]/40 bg-[#12131c]">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#8b5cf6]" />
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#f97316]" />
              </span>
              <span className="font-display text-lg font-bold tracking-wider text-white">
                THE BLIP <span className="text-[#a78bfa]">CAFE</span>
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              A Bengaluru gaming cafe combining PlayStation 4 &amp; 5 setups, racing simulators,
              sandwiches, wraps, fries, and mocktails in a welcoming social lounge.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND.instagramPlaceholderUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The Blip Cafe Instagram (placeholder link)"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-[#8b5cf6]/50 hover:text-white"
              >
                <svg
                  className="h-4 w-4 text-[#a78bfa]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-300">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-300">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#a78bfa]" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#fb923c]" aria-hidden="true" />
                <a href={BRAND.phoneHref} className="text-zinc-200 hover:text-white">
                  {BRAND.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} The Blip Cafe. Frontend demonstration showcase.</p>
          <p>Gubbalala, Subramanyapura, Bengaluru • Closes at {BRAND.closingTime}</p>
        </div>
      </div>
    </footer>
  );
}
