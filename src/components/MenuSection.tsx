import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import {
  IMAGES,
  Language,
  MenuCategoryKey,
  MenuItem,
  menuData,
  translations,
} from '../data/content';
import { MediaImage } from './MediaImage';

interface MenuSectionProps {
  lang: Language;
  category: MenuCategoryKey;
  onSelectCategory: (cat: MenuCategoryKey) => void;
  onInspectItem: (item: MenuItem) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const categories: { key: MenuCategoryKey; labelKey: keyof typeof translations.en }[] = [
  { key: 'specialty', labelKey: 'tab_specialty' },
  { key: 'espresso', labelKey: 'tab_espresso' },
  { key: 'signature', labelKey: 'tab_signature' },
  { key: 'cold', labelKey: 'tab_cold' },
  { key: 'pastries', labelKey: 'tab_pastries' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

const itemThumbnail: Record<string, { src: string; position: string }> = {
  'ethiopia-guji': { src: IMAGES.dripper, position: 'object-center' },
  'panama-geisha': { src: IMAGES.hero, position: 'object-center' },
  'colombia-huila': { src: IMAGES.dripper, position: 'object-right' },
  'kenya-nyeri': { src: IMAGES.hero, position: 'object-bottom' },
  'saya-house-espresso': { src: IMAGES.basaltBar, position: 'object-center' },
  cortado: { src: IMAGES.basaltBar, position: 'object-left' },
  'flat-white': { src: IMAGES.story, position: 'object-center' },
  cappuccino: { src: IMAGES.listeningLounge, position: 'object-bottom' },
  'saffron-cortado': { src: IMAGES.basaltBar, position: 'object-center' },
  'black-sesame-latte': { src: IMAGES.story, position: 'object-bottom' },
  'smoked-rose-tonic': { src: IMAGES.cardamomTonic, position: 'object-center' },
  'kyoto-slow-drip': { src: IMAGES.dripper, position: 'object-center' },
  'iced-matcha-uji': { src: IMAGES.cardamomTonic, position: 'object-right' },
  'cascara-sparkling': { src: IMAGES.cardamomTonic, position: 'object-center' },
};

export function MenuSection({
  lang,
  category,
  onSelectCategory,
  onInspectItem,
  savedIds,
  onToggleSave,
}: MenuSectionProps) {
  const t = translations[lang];
  const items = menuData[category];

  return (
    <section
      id="menu"
      className="py-24 md:py-32 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <p className="text-[11px] font-medium text-primary tracking-[0.18em] mb-3">
              {t.menu_eyebrow}
            </p>
            <h2 className="font-display text-[30px] md:text-[42px] leading-[1.16] text-on-surface">
              {t.menu_title}
            </h2>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-sm leading-relaxed text-on-surface-variant">{t.menu_subtitle}</p>
            <p className="text-xs text-outline">{t.menu_hint}</p>
          </div>
        </motion.div>

        {/* Category Tabs with sliding bronze highlight */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex flex-wrap gap-2 mb-12 border-b border-outline-variant pb-4"
        >
          {categories.map((cat) => {
            const isActive = category === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.key)}
                className={`relative px-5 py-2.5 text-xs font-medium tracking-[0.08em] border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-outline-variant bg-transparent text-on-surface-variant hover:border-primary/70 hover:text-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="saya-menu-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-surface-container -z-0"
                  />
                )}
                <span className="relative z-10">{t[cat.labelKey]}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {items.map((item) => {
              const data = item[lang];
              const isSaved = savedIds.includes(item.id);
              const thumb = itemThumbnail[item.id];

              return (
                <article
                  key={item.id}
                  onClick={() => onInspectItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectItem(item);
                    }
                  }}
                  className="group bg-surface-container-low border border-outline-variant hover:border-primary transition-colors duration-200 flex flex-col sm:flex-row overflow-hidden cursor-pointer"
                >
                  {thumb && (
                    <div className="sm:w-36 md:w-40 h-44 sm:h-auto shrink-0 overflow-hidden bg-surface-container-lowest border-b sm:border-b-0 sm:border-e border-outline-variant/70">
                      <MediaImage
                        src={thumb.src}
                        alt={data.name}
                        className={`w-full h-full object-cover ${thumb.position} transition-transform duration-500 ease-out group-hover:scale-105`}
                        fallbackTitle={data.name}
                      />
                    </div>
                  )}

                  <div className="p-6 flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-2.5">
                        <h3 className="font-display text-[21px] leading-snug text-on-surface group-hover:text-primary transition-colors">
                          {data.name}
                        </h3>
                        <span className="text-[13px] font-medium text-primary whitespace-nowrap tabular-nums pt-1">
                          {data.price}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-on-surface-variant mb-5">
                        {data.notes}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-outline-variant/80 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-medium tracking-[0.06em] text-outline truncate">
                        {data.origin}
                      </span>

                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(item.id);
                          }}
                          aria-label={isSaved ? t.modal_saved : t.modal_save}
                          className={`p-1 transition-colors cursor-pointer ${
                            isSaved
                              ? 'text-primary'
                              : 'text-outline hover:text-primary'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-primary' : ''}`} />
                        </button>
                        <ArrowUpRight className="w-4 h-4 text-outline group-hover:text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
