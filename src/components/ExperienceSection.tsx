import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGES, Language, translations } from '../data/content';
import { MediaImage } from './MediaImage';

interface ExperienceSectionProps {
  lang: Language;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const t = translations[lang];
  const [activeIndex, setActiveIndex] = useState(0);

  const pillars = [
    {
      number: '01',
      title: t.exp_1_title,
      desc: t.exp_1_desc,
      image: IMAGES.dripper,
      alt:
        lang === 'en'
          ? 'Single-origin ceramic pour-over dripper resting on honed dark slate'
          : 'دریپر سرامیکی تک‌خاستگاه روی سینی سنگ اسلیت تیره',
      detail:
        lang === 'en'
          ? 'Ethiopia · Colombia · Panama — Harvested 1,850m–2,100m'
          : 'اتیوپی · کلمبیا · پاناما — ارتفاع ۱۸۵۰ تا ۲۱۰۰ متر',
    },
    {
      number: '02',
      title: t.exp_2_title,
      desc: t.exp_2_desc,
      image: IMAGES.basaltBar,
      alt:
        lang === 'en'
          ? 'Honed black basalt roasting and espresso bar illuminated by warm bronze pendants'
          : 'بار اسپرسو و برشته‌کاری سنگ بازالت سیاه با نور برنزی ملایم',
      detail:
        lang === 'en'
          ? '12kg Small-Batch Drum — Nordic Light-to-Medium Curve'
          : 'درام ۱۲ کیلوگرمی — منحنی روشن تا متوسط نوردیک',
    },
    {
      number: '03',
      title: t.exp_3_title,
      desc: t.exp_3_desc,
      image: IMAGES.hero,
      alt:
        lang === 'en'
          ? 'Unhurried gooseneck kettle pour-over ritual on black basalt stone'
          : 'آیین دم‌آوری آرام با کتری گردن‌غازی روی سنگ بازالت سیاه',
      detail:
        lang === 'en'
          ? 'Remineralized Water · 93°C ± 0.5°C · 1:16 Ratio'
          : 'آب معدنی‌شده · دمای ۹۳ درجه · نسبت ۱ به ۱۶',
    },
  ];

  const active = pillars[activeIndex];

  return (
    <section
      id="experience"
      className="py-24 md:py-32 bg-surface border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mb-14 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="text-[11px] font-medium text-primary tracking-[0.18em] mb-3">
              {t.exp_eyebrow}
            </p>
            <h2 className="font-display text-[30px] md:text-[42px] leading-[1.16] text-on-surface text-balance">
              {t.exp_title}
            </h2>
          </div>
          <p className="text-xs text-on-surface-variant tracking-[0.06em]">
            {lang === 'en'
              ? 'Select a pillar to inspect its craft details.'
              : 'برای مشاهده جزئیات هر مرحله، آن را انتخاب کنید.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Interactive Pillars Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {pillars.map((pillar, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={pillar.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group text-start p-7 border transition-colors duration-200 cursor-pointer flex-1 flex flex-col justify-center ${
                    isSelected
                      ? 'bg-surface-container border-primary'
                      : 'bg-surface-container-low border-outline-variant hover:border-outline'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <h3
                      className={`font-display text-[22px] leading-snug transition-colors ${
                        isSelected
                          ? 'text-primary'
                          : 'text-on-surface group-hover:text-primary'
                      }`}
                    >
                      {pillar.title}
                    </h3>
                    <span className="text-xs font-medium tracking-[0.1em] text-primary tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-on-surface-variant">{pillar.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Accompanying Editorial Media Panel */}
          <div className="lg:col-span-7 border border-outline-variant bg-surface-container-low p-3 flex flex-col">
            <div className="relative w-full h-80 sm:h-[420px] lg:h-full lg:min-h-[460px] overflow-hidden bg-surface-container-lowest">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0"
                >
                  <MediaImage
                    src={active.image}
                    alt={active.alt}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={active.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/85 via-surface-container-lowest/15 to-transparent"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 z-10">
                <div>
                  <p className="text-[11px] font-medium text-primary tracking-[0.14em] tabular-nums mb-1">
                    {active.number}
                  </p>
                  <p className="font-display text-xl text-on-surface">{active.title}</p>
                </div>
                <p className="text-xs text-on-surface-variant tracking-[0.04em]">{active.detail}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
