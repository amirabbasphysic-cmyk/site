import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  IMAGES,
  Language,
  MenuCategoryKey,
  MenuItem,
  galleryItems,
  translations,
} from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ArchitecturalMap } from './components/ArchitecturalMap';
import { MediaImage } from './components/MediaImage';
import {
  GalleryLightbox,
  JournalDrawer,
  MenuModal,
  ReservationModal,
  SavedDrawer,
} from './components/Overlays';

const EASE = [0.16, 1, 0.3, 1] as const;
const SECTION_IDS = ['home', 'story', 'menu', 'experience', 'gallery', 'contact'] as const;

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('saya_lang');
      return stored === 'fa' ? 'fa' : 'en';
    } catch {
      return 'en';
    }
  });

  const [category, setCategory] = useState<MenuCategoryKey>('specialty');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [inspectedItem, setInspectedItem] = useState<MenuItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('saya_saved_menu');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const t = translations[lang];

  // Sync HTML lang & dir whenever language toggles
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');
    try {
      localStorage.setItem('saya_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Persist bookmarked tasting items
  useEffect(() => {
    try {
      localStorage.setItem('saya_saved_menu', JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  // Track active navigation section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const copyText = useCallback(
    async (value: string, message: string) => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // Fallback silent copy feedback
      }
      showToast(message);
    },
    [showToast]
  );

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-on-surface flex flex-col">
        <Navbar
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fa' : 'en'))}
          activeSection={activeSection}
          savedCount={savedIds.length}
          onOpenSaved={() => setSavedOpen(true)}
        />

        <main className="flex-1">
          {/* 1. Hero Experience */}
          <HeroSection lang={lang} />

          {/* 2. Brand Story */}
          <section id="story" className="py-24 md:py-32 bg-surface border-t border-outline-variant">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  className="lg:col-span-5"
                >
                  <div className="border border-outline-variant bg-surface-container-low p-3">
                    <div className="overflow-hidden">
                      <MediaImage
                        src={IMAGES.story}
                        alt={
                          lang === 'en'
                            ? 'SĀYA architectural interior with honed black basalt and charred cedar'
                            : 'معماری داخلی سایه با سنگ بازالت سیاه و چوب سدر سوخته'
                        }
                        className="w-full h-[460px] md:h-[540px] object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                        fallbackTitle={t.story_title}
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
                  className="lg:col-span-7 lg:ps-8"
                >
                  <p className="text-[11px] font-medium text-primary tracking-[0.18em] mb-4">
                    {t.story_eyebrow}
                  </p>
                  <h2 className="font-display text-[30px] md:text-[42px] leading-[1.16] text-on-surface mb-8 text-balance">
                    {t.story_title}
                  </h2>
                  <div className="space-y-6 text-on-surface-variant text-base leading-[1.78] max-w-2xl">
                    <p>{t.story_p1}</p>
                    <p>{t.story_p2}</p>
                  </div>
                  <div className="mt-10 pt-8 border-t border-outline-variant grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <div>
                      <p className="font-display text-3xl text-primary tabular-nums">92+</p>
                      <p className="text-[11px] font-medium text-on-surface-variant mt-1.5 tracking-[0.06em]">
                        {t.story_stat_1}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-3xl text-primary tabular-nums">1,950m</p>
                      <p className="text-[11px] font-medium text-on-surface-variant mt-1.5 tracking-[0.06em]">
                        {t.story_stat_2}
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-3xl text-primary tabular-nums">12kg</p>
                      <p className="text-[11px] font-medium text-on-surface-variant mt-1.5 tracking-[0.06em]">
                        {t.story_stat_3}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 3. Signature Menu */}
          <MenuSection
            lang={lang}
            category={category}
            onSelectCategory={setCategory}
            onInspectItem={setInspectedItem}
            savedIds={savedIds}
            onToggleSave={toggleSave}
          />

          {/* 4. Coffee Experience */}
          <ExperienceSection lang={lang} />

          {/* 5. Visual Gallery */}
          <section
            id="gallery"
            className="py-24 md:py-32 bg-surface-container-lowest border-t border-outline-variant"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4"
              >
                <div>
                  <p className="text-[11px] font-medium text-primary tracking-[0.18em] mb-3">
                    {t.gal_eyebrow}
                  </p>
                  <h2 className="font-display text-[30px] md:text-[42px] leading-[1.16] text-on-surface">
                    {t.gal_title}
                  </h2>
                </div>
                <p className="text-xs text-outline tracking-[0.04em]">{t.gal_hint}</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {galleryItems.map((item, idx) => (
                  <motion.figure
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: idx * 0.06, ease: EASE }}
                    onClick={() => setLightboxIndex(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    className={`${
                      item.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5'
                    } border border-outline-variant bg-surface-container-low hover:border-primary transition-colors duration-300 overflow-hidden group cursor-pointer`}
                  >
                    <div className="relative overflow-hidden bg-surface-container-lowest">
                      <MediaImage
                        src={item.image}
                        alt={item.alt[lang]}
                        className={`w-full ${item.aspectClass} object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                        fallbackTitle={item.caption[lang]}
                      />
                    </div>
                    <figcaption className="p-5 border-t border-outline-variant flex justify-between items-center gap-4">
                      <span className="text-sm text-on-surface group-hover:text-primary transition-colors">
                        {item.caption[lang]}
                      </span>
                      <span className="text-[11px] font-medium text-primary tracking-[0.1em] tabular-nums shrink-0">
                        {item.index}
                      </span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Location & Contact */}
          <section id="contact" className="py-24 md:py-32 bg-surface border-t border-outline-variant">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="lg:col-span-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] font-medium text-primary tracking-[0.18em] mb-3">
                      {t.contact_eyebrow}
                    </p>
                    <h2 className="font-display text-[30px] md:text-[42px] leading-[1.16] text-on-surface mb-8">
                      {t.contact_title}
                    </h2>
                    <div className="space-y-8 border-t border-outline-variant pt-8">
                      <div>
                        <p className="text-[11px] font-medium text-primary tracking-[0.12em] mb-2">
                          {t.contact_addr_label}
                        </p>
                        <p className="text-base text-on-surface">{t.contact_addr_val}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-primary tracking-[0.12em] mb-2">
                          {t.contact_hours_label}
                        </p>
                        <p className="text-base text-on-surface tabular-nums">
                          {t.contact_hours_val}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-primary tracking-[0.12em] mb-2">
                          {t.contact_concierge_label}
                        </p>
                        <div className="flex flex-col items-start gap-1.5">
                          <button
                            type="button"
                            onClick={() => copyText(t.contact_email, t.copied_email)}
                            className="inline-flex items-center gap-2 text-base text-on-surface hover:text-primary transition-colors cursor-pointer"
                          >
                            <span dir="ltr">{t.contact_email}</span>
                            <Copy className="w-3.5 h-3.5 text-outline" />
                          </button>
                          <button
                            type="button"
                            onClick={() => copyText(t.contact_phone, t.copied_phone)}
                            className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors tabular-nums cursor-pointer"
                          >
                            <span dir="ltr">{t.contact_phone}</span>
                            <Copy className="w-3.5 h-3.5 text-outline" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mt-9">
                      <button
                        type="button"
                        onClick={() => setReserveOpen(true)}
                        className="px-7 py-3.5 bg-primary-container text-on-primary-container text-xs font-medium tracking-[0.1em] hover:bg-primary transition-colors border border-primary-container cursor-pointer"
                      >
                        {lang === 'en' ? 'Reserve Tasting Bar' : 'رزرو بار مزه'}
                      </button>
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-outline-variant flex items-center gap-7">
                    <button
                      type="button"
                      onClick={() => copyText('@sayacoffee', t.copied_instagram)}
                      className="text-xs font-medium tracking-[0.12em] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      {t.contact_instagram}
                    </button>
                    <button
                      type="button"
                      onClick={() => setJournalOpen(true)}
                      className="text-xs font-medium tracking-[0.12em] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      {t.contact_journal}
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                  className="lg:col-span-7"
                >
                  <div className="h-full min-h-[380px] border border-outline-variant bg-surface-container-low p-3 flex flex-col">
                    <ArchitecturalMap
                      lang={lang}
                      onCopyCoords={() => copyText('35.7921, 51.4256', t.copied_coords)}
                    />
                    <div className="pt-4 px-2 pb-1 flex justify-between items-center gap-4">
                      <span className="text-[11px] font-medium text-on-surface-variant tracking-[0.08em] tabular-nums">
                        {t.map_caption}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText('35.7921, 51.4256', t.copied_coords)}
                        aria-label={t.copied_coords}
                        className="text-primary hover:text-on-surface transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="w-full bg-surface border-t border-outline-variant">
          <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-6 md:px-12 py-10 gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-start">
              <span className="font-display text-xl tracking-[0.14em] text-on-surface">
                {t.brand}
              </span>
              <span className="text-sm text-on-surface-variant">{t.footer_copy}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {SECTION_IDS.map((id) => {
                const key = `nav_${id}` as keyof typeof translations.en;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={`text-[11px] font-medium tracking-[0.1em] transition-colors duration-200 whitespace-nowrap ${
                      activeSection === id
                        ? 'text-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {t[key]}
                  </a>
                );
              })}
            </div>
          </div>
        </footer>

        {/* Interactive Modals & Drawers */}
        <MenuModal
          item={inspectedItem}
          lang={lang}
          isSaved={inspectedItem ? savedIds.includes(inspectedItem.id) : false}
          onToggleSave={toggleSave}
          onClose={() => setInspectedItem(null)}
        />
        <GalleryLightbox
          items={galleryItems}
          activeIndex={lightboxIndex}
          lang={lang}
          onChangeIndex={setLightboxIndex}
        />
        <JournalDrawer open={journalOpen} lang={lang} onClose={() => setJournalOpen(false)} />
        <SavedDrawer
          open={savedOpen}
          lang={lang}
          savedIds={savedIds}
          onRemove={toggleSave}
          onClear={() => setSavedIds([])}
          onClose={() => setSavedOpen(false)}
        />
        <ReservationModal open={reserveOpen} lang={lang} onClose={() => setReserveOpen(false)} />

        {/* Quiet Clipboard Feedback Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: EASE }}
              role="status"
              aria-live="polite"
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-surface-container border border-primary/60 text-xs font-medium text-on-surface tracking-[0.06em] inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5 text-primary" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
