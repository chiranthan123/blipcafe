import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Gaming', href: '#gaming' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'glass-panel shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'border border-white/5 bg-[#07070a]/55 backdrop-blur-md'
        }`}
      >
        {/* Typographic Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded-md"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#8b5cf6]/40 bg-[#12131c]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#8b5cf6] transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#f97316]" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#f97316]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-wider text-white sm:text-lg">
              THE BLIP <span className="text-[#a78bfa]">CAFE</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              Gaming Lounge • BLR
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] rounded-md"
              >
                {link.label}
                <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-[#8b5cf6] to-[#f97316] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(139,92,246,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] sm:inline-flex"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Find Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="glass-panel mx-auto mt-2 max-w-7xl overflow-hidden rounded-xl p-4 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className="block rounded-lg px-4 py-3 text-base font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-white/10 pt-3">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#f97316] px-4 py-3 text-sm font-semibold text-white"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Find Us in Gubbalala</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
