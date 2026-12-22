import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Language, translations } from '../data/content';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  activeSection: string;
  savedCount: number;
  onOpenSaved: () => void;
}

const navItems = [
  { id: 'home', key: 'nav_home' },
  { id: 'story', key: 'nav_story' },
  { id: 'menu', key: 'nav_menu' },
  { id: 'experience', key: 'nav_experience' },
  { id: 'gallery', key: 'nav_gallery' },
  { id: 'contact', key: 'nav_contact' },
] as const;

export function Navbar({ lang, onToggleLang, activeSection, savedCount, onOpenSaved }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 w-full z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'bg-surface-container-lowest/92 backdrop-blur-md border-outline-variant'
          : 'bg-surface-container-lowest/60 backdrop-blur-sm border-outline-variant/40'
      }`}
    >
      <div className="flex justify-between items-center gap-8 w-full max-w-7xl mx-auto px-6 md:px-12 py-4">
        <a
          href="#home"
          className="font-display text-[26px] leading-none tracking-[0.14em] text-on-surface hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0"
        >
          {t.brand}
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative text-xs font-medium tracking-[0.08em] py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {t[item.key]}
                {isActive && (
                  <motion.span
                    layoutId="saya-nav-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-px bg-primary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {savedCount > 0 && (
            <button
              type="button"
              onClick={onOpenSaved}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-primary border border-outline-variant hover:border-primary px-3 py-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.saved_label}</span>
              <span className="tabular-nums text-on-surface">({savedCount})</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch Language"
            className="text-xs font-medium tracking-[0.08em] text-on-surface hover:text-primary border border-outline-variant hover:border-primary px-3.5 py-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className={lang === 'en' ? 'text-primary' : 'text-on-surface-variant'}>EN</span>
            <span className="text-outline-variant mx-1.5">/</span>
            <span className={lang === 'fa' ? 'text-primary' : 'text-on-surface-variant'}>FA</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-on-surface hover:text-primary border border-outline-variant/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked bronze reading hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: lang === 'fa' ? '100% 50%' : '0% 50%' }}
        className="h-px w-full bg-primary/70 pointer-events-none"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-surface-container-lowest/98 backdrop-blur-md border-t border-outline-variant px-6 py-5"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2 text-sm font-medium tracking-[0.06em] transition-colors ${
                      isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {t[item.key]}
                  </a>
                );
              })}
              {savedCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSaved();
                  }}
                  className="mt-2 pt-3 border-t border-outline-variant text-start text-sm font-medium text-primary cursor-pointer"
                >
                  {t.saved_label} ({savedCount})
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
