import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Check, ChevronLeft, ChevronRight, Trash2, X } from 'lucide-react';
import {
  GalleryItem,
  Language,
  MenuItem,
  journalEntries,
  menuData,
  translations,
} from '../data/content';
import { MediaImage } from './MediaImage';

const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------- 1. Menu Item Extraction Monograph Modal ---------- */
interface MenuModalProps {
  item: MenuItem | null;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function MenuModal({ item, lang, isSaved, onToggleSave, onClose }: MenuModalProps) {
  const t = translations[lang];

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/85 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={item[lang].name}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-surface-container-low border border-outline-variant p-7 sm:p-9 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.modal_close}
              className="absolute top-5 end-5 p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[11px] font-medium text-primary tracking-[0.14em] mb-3">
              {item[lang].origin}
            </p>
            <div className="flex items-baseline justify-between gap-4 pe-8 mb-3">
              <h3 className="font-display text-2xl sm:text-[28px] leading-snug text-on-surface">
                {item[lang].name}
              </h3>
              <span className="text-sm font-medium text-primary tabular-nums whitespace-nowrap">
                {item[lang].price}
              </span>
            </div>
            <p className="text-sm text-primary/90 mb-5">{item[lang].notes}</p>
            <p className="text-sm leading-relaxed text-on-surface-variant mb-7">
              {item.story[lang]}
            </p>

            {/* Brewing Specs */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 py-5 border-y border-outline-variant mb-7">
              <div>
                <dt className="text-[11px] text-outline mb-1">{t.modal_dose}</dt>
                <dd className="text-sm text-on-surface tabular-nums">{item.specs.dose[lang]}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-outline mb-1">{t.modal_yield}</dt>
                <dd className="text-sm text-on-surface tabular-nums">{item.specs.yield[lang]}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-outline mb-1">{t.modal_temp}</dt>
                <dd className="text-sm text-on-surface tabular-nums">
                  {item.specs.temperature[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-outline mb-1">{t.modal_time}</dt>
                <dd className="text-sm text-on-surface tabular-nums">{item.specs.time[lang]}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[11px] text-outline mb-1">{t.modal_method}</dt>
                <dd className="text-sm text-on-surface">{item.specs.method[lang]}</dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(item.id)}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.08em] border transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-primary-container text-on-primary-container border-primary-container hover:bg-primary'
                    : 'bg-transparent text-on-surface border-outline-variant hover:border-primary hover:text-primary'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                <span>{isSaved ? t.modal_saved : t.modal_save}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 text-xs font-medium tracking-[0.08em] text-on-surface-variant border border-outline-variant hover:border-outline hover:text-on-surface transition-colors cursor-pointer"
              >
                {t.modal_close}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- 2. Architectural Gallery Lightbox ---------- */
interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  lang: Language;
  onChangeIndex: (index: number | null) => void;
}

export function GalleryLightbox({ items, activeIndex, lang, onChangeIndex }: LightboxProps) {
  const t = translations[lang];
  const isRtl = lang === 'fa';

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeIndex(null);
      if (e.key === 'ArrowRight') {
        const delta = isRtl ? -1 : 1;
        onChangeIndex((activeIndex + delta + items.length) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        const delta = isRtl ? 1 : -1;
        onChangeIndex((activeIndex + delta + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, isRtl, items.length, onChangeIndex]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => onChangeIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/94 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption[lang]}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-surface-container-low border border-outline-variant p-3 sm:p-4"
          >
            <div className="relative w-full aspect-[16/10] bg-surface-container-lowest overflow-hidden">
              <MediaImage
                src={current.image}
                alt={current.alt[lang]}
                className="w-full h-full object-cover"
                fallbackTitle={current.caption[lang]}
              />
              <button
                type="button"
                onClick={() => onChangeIndex(null)}
                aria-label={t.modal_close}
                className="absolute top-4 end-4 p-2.5 bg-surface-container-lowest/80 text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-4 px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-medium text-primary tracking-[0.12em] tabular-nums">
                    {current.index}
                  </span>
                  <h3 className="font-display text-xl text-on-surface">{current.caption[lang]}</h3>
                </div>
                <p className="text-sm text-on-surface-variant">{current.detail[lang]}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                  aria-label={t.modal_prev}
                  className="p-2.5 border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronRight className="w-4 h-4" />
                  ) : (
                    <ChevronLeft className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label={t.modal_next}
                  className="p-2.5 border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  {isRtl ? (
                    <ChevronLeft className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- 3. Editorial Journal Drawer ---------- */
interface JournalDrawerProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function JournalDrawer({ open, lang, onClose }: JournalDrawerProps) {
  const t = translations[lang];
  const [expandedId, setExpandedId] = useState<string>(journalEntries[0].id);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-surface-container-lowest/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.journal_title}
        >
          <motion.aside
            initial={{ x: lang === 'fa' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'fa' ? '-100%' : '100%' }}
            transition={{ duration: 0.34, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg h-full bg-surface-container-low border-s border-outline-variant p-7 sm:p-10 overflow-y-auto flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-outline-variant mb-8">
              <div>
                <p className="text-[11px] font-medium text-primary tracking-[0.16em] mb-2">
                  {t.contact_journal}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-on-surface">
                  {t.journal_title}
                </h3>
                <p className="text-sm text-on-surface-variant mt-2">{t.journal_subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.modal_close}
                className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {journalEntries.map((entry) => {
                const isExpanded = expandedId === entry.id;
                return (
                  <article key={entry.id} className="pb-6 border-b border-outline-variant/70">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : entry.id)}
                      className="w-full text-start cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 text-[11px] text-outline mb-2">
                        <span>{entry.date[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.readingTime[lang]}</span>
                      </div>
                      <h4 className="font-display text-xl text-on-surface group-hover:text-primary transition-colors mb-2">
                        {entry.title[lang]}
                      </h4>
                      <p className="text-sm text-on-surface-variant">{entry.excerpt[lang]}</p>
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22 }}
                          className="text-sm leading-relaxed text-on-surface mt-4"
                        >
                          {entry.body[lang]}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- 4. Saved Tasting List Drawer ---------- */
interface SavedDrawerProps {
  open: boolean;
  lang: Language;
  savedIds: string[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onClose: () => void;
}

const allItems: MenuItem[] = Object.values(menuData).flat();

export function SavedDrawer({
  open,
  lang,
  savedIds,
  onRemove,
  onClear,
  onClose,
}: SavedDrawerProps) {
  const t = translations[lang];
  const savedItems = allItems.filter((item) => savedIds.includes(item.id));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-surface-container-lowest/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t.saved_label}
        >
          <motion.aside
            initial={{ x: lang === 'fa' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'fa' ? '-100%' : '100%' }}
            transition={{ duration: 0.32, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-surface-container-low border-s border-outline-variant p-7 sm:p-9 overflow-y-auto flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-outline-variant mb-6">
              <div>
                <p className="text-[11px] font-medium text-primary tracking-[0.16em] mb-1.5">
                  {t.brand}
                </p>
                <h3 className="font-display text-2xl text-on-surface">
                  {lang === 'en' ? 'Tasting List' : 'فهرست طعم'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.modal_close}
                className="p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {savedItems.length === 0 ? (
              <p className="text-sm text-on-surface-variant py-8">
                {lang === 'en'
                  ? 'Your tasting list is currently empty. Bookmark any offering from the menu to remember it for your visit.'
                  : 'فهرست طعم شما خالی است. برای به‌خاطر سپردن هر نوشیدنی در مراجعه بعدی، آن را از منو ذخیره کنید.'}
              </p>
            ) : (
              <>
                <div className="flex-1 space-y-4">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="pb-4 border-b border-outline-variant/70 flex items-start justify-between gap-4"
                    >
                      <div>
                        <h4 className="font-display text-lg text-on-surface">{item[lang].name}</h4>
                        <p className="text-xs text-on-surface-variant mt-1">{item[lang].notes}</p>
                        <p className="text-xs text-primary mt-1.5 tabular-nums">
                          {item[lang].price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={lang === 'en' ? 'Remove item' : 'حذف آیتم'}
                        className="p-1.5 text-outline hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onClear}
                  className="mt-8 w-full py-3 text-xs font-medium tracking-[0.08em] text-on-surface-variant border border-outline-variant hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Clear List' : 'پاک کردن فهرست'}
                </button>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- 5. Reserve Tasting Bar Drawer ---------- */
interface ReservationModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function ReservationModal({ open, lang, onClose }: ReservationModalProps) {
  const t = translations[lang];
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('2');
  const [slot, setSlot] = useState('17:00');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      localStorage.setItem(
        'saya_last_reservation',
        JSON.stringify({ name: name.trim(), guests, slot })
      );
    } catch {
      // Ignore storage quota errors
    }
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    setName('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/85 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Reserve Tasting Bar' : 'رزرو بار مزه'}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface-container-low border border-outline-variant p-7 sm:p-9 relative"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label={t.modal_close}
              className="absolute top-5 end-5 p-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[11px] font-medium text-primary tracking-[0.16em] mb-2">
              {t.contact_eyebrow}
            </p>
            <h3 className="font-display text-2xl sm:text-[26px] text-on-surface mb-6">
              {lang === 'en' ? 'Reserve the Tasting Bar' : 'رزرو صندلی بار مزه'}
            </h3>

            {confirmed ? (
              <div className="space-y-5">
                <div className="flex items-start gap-3 py-4 border-y border-outline-variant text-on-surface">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm leading-relaxed">
                    {lang === 'en'
                      ? `Thank you, ${name.trim()}. Your quiet table for ${guests} guest(s) at ${slot} has been noted for our Elahieh sanctuary.`
                      : `${name.trim()} گرامی، درخواست میز آرام شما برای ${guests} نفر در ساعت ${slot} در شعبه الهیه ثبت شد.`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full py-3 bg-primary-container text-on-primary-container text-xs font-medium tracking-[0.08em] hover:bg-primary transition-colors cursor-pointer"
                >
                  {t.modal_close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs text-on-surface-variant mb-2">
                    {lang === 'en' ? 'Full Name' : 'نام و نام خانوادگی'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Sara Rad' : 'مثلاً سارا راد'}
                    className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-on-surface-variant mb-2">
                      {lang === 'en' ? 'Guests' : 'تعداد نفرات'}
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant text-sm text-on-surface focus:border-primary focus:outline-none transition-colors"
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-on-surface-variant mb-2">
                      {lang === 'en' ? 'Preferred Time' : 'ساعت پیشنهادی'}
                    </label>
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant text-sm text-on-surface tabular-nums focus:border-primary focus:outline-none transition-colors"
                    >
                      <option value="09:30">09:30</option>
                      <option value="11:00">11:00</option>
                      <option value="14:30">14:30</option>
                      <option value="17:00">17:00</option>
                      <option value="19:30">19:30</option>
                      <option value="21:00">21:00</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary-container text-on-primary-container text-xs font-medium tracking-[0.08em] hover:bg-primary transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Confirm Request' : 'ثبت درخواست رزرو'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
