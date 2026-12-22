import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { IMAGES, Language, translations } from '../data/content';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  lang: Language;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ lang }: HeroSectionProps) {
  const t = translations[lang];
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-[88vh] md:min-h-[92vh] flex items-center justify-center overflow-hidden bg-surface-container-lowest"
    >
      <motion.div
        style={{ y: mediaY, scale: mediaScale }}
        className="absolute inset-0 will-change-transform"
      >
        <MediaImage
          src={IMAGES.hero}
          alt={
            lang === 'en'
              ? 'SĀYA Specialty Pour-Over Extraction on honed black basalt counter'
              : 'دم‌آوری دستی قهوه تخصصی سایه روی کانتر سنگ بازالت سیاه'
          }
          className="w-full h-full object-cover object-center opacity-70"
          fallbackTitle={t.brand}
        />
      </motion.div>

      {/* Measured chiaroscuro contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest/85 via-surface-container-lowest/48 to-surface"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial from-transparent via-surface-container-lowest/20 to-surface-container-lowest/80"
      />

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-20 text-center"
      >
        <motion.p
          initial={{ opacity: 0.01, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="text-[11px] font-medium text-primary tracking-[0.2em] mb-7"
        >
          {t.hero_eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0.01, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
          className={`font-display text-on-surface leading-[1.02] mb-6 ${
            lang === 'en'
              ? 'text-[clamp(3.75rem,11vw,8.75rem)] tracking-[0.22em] ps-[0.22em]'
              : 'text-[clamp(3.75rem,11vw,8.25rem)] font-medium'
          }`}
        >
          {t.hero_title}
        </motion.h1>

        {/* Subtle drawn bronze hairline */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
          className="mx-auto w-20 h-px bg-primary/70 mb-7 origin-center"
        />

        <motion.p
          initial={{ opacity: 0.01, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: EASE }}
          className="font-display text-xl sm:text-2xl md:text-[26px] text-on-surface-variant max-w-xl mx-auto mb-11 leading-relaxed text-balance"
        >
          {t.hero_subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0.01, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-3.5 bg-primary-container text-on-primary-container text-xs font-medium tracking-[0.1em] hover:bg-primary transition-colors duration-200 border border-primary-container whitespace-nowrap shrink-0"
          >
            {t.hero_cta_menu}
          </a>
          <a
            href="#story"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent text-on-surface text-xs font-medium tracking-[0.1em] border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {t.hero_cta_story}
          </a>
        </motion.div>
      </motion.div>

      {/* Quiet scroll cue */}
      <motion.a
        href="#story"
        aria-label={t.hero_cta_story}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-on-surface-variant/75 hover:text-primary transition-colors"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 stroke-[1.5]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
