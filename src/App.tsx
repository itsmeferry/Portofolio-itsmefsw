/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import {
  ArrowDownRight,
  ArrowUp,
  CandlestickChart,
  FileText,
  Moon,
  Palette,
  Sun,
  User,
  Video,
} from 'lucide-react';
import {
  CHVERSE_CHANNELS,
  EXCHANGE_PARTNERS,
  Lang,
  MaterialSeed,
  PROFILE_DATA,
  SKILL_EXPERIENCE_MAP,
  SOCIAL_LINKS,
} from './data/portfolioData';
import { TraderCreatorSection } from './components/TraderCreatorSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AffiliateVolumeSection } from './components/AffiliateVolumeSection';
import { ExchangeEventsSection } from './components/ExchangeEventsSection';
import { FeaturedContentSection } from './components/FeaturedContentSection';
import { SocialProofSection } from './components/SocialProofSection';
import { SkillsEducationSection } from './components/SkillsEducationSection';
import { SocialAndContactSection } from './components/SocialAndContactSection';
import { ExperienceDetailModal, ModalSelection } from './components/ExperienceDetailModal';
import { ExchangeOfficialLogo, SocialBrandIcon } from './components/BrandIcons';
import { MaterialDivider } from './components/MaterialDivider';
import { AppSkeleton } from './components/AppSkeleton';

const SEED_OPTIONS: { id: MaterialSeed; label: string; swatch: string }[] = [
  { id: 'emerald', label: 'Emerald Mint', swatch: '#007965' },
  { id: 'cobalt', label: 'Cobalt', swatch: '#1453D1' },
  { id: 'amber', label: 'Amber', swatch: '#9A5B00' },
];

const detectBrowserLang = (): Lang => {
  if (typeof navigator === 'undefined') return 'id';
  const raw = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
  if (raw.startsWith('id') || raw.startsWith('ms')) {
    return 'id';
  }
  return 'en';
};

export default function App() {
  const [lang, setLang] = useState<Lang>(detectBrowserLang);
  const [seed, setSeed] = useState<MaterialSeed>('emerald');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);
  const [photoError, setPhotoError] = useState<boolean>(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);
  const [selectedCollaborationTopic, setSelectedCollaborationTopic] = useState<string | undefined>(
    undefined
  );

  const activeSkill = hoveredSkill ?? pinnedSkill;
  const highlightedIds = activeSkill ? (SKILL_EXPERIENCE_MAP[activeSkill] ?? []) : [];

  const handleTogglePinSkill = (skill: string) => {
    setPinnedSkill((prev) => (prev === skill ? null : skill));
  };

  useEffect(() => {
    let active = true;
    const minDelay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 420);
    });
    const fontsReady =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();
    const fallbackTimeout = window.setTimeout(() => {
      if (active) setIsInitializing(false);
    }, 900);

    Promise.all([minDelay, fontsReady]).then(() => {
      window.clearTimeout(fallbackTimeout);
      if (active) setIsInitializing(false);
    });

    return () => {
      active = false;
      window.clearTimeout(fallbackTimeout);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 500);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [isInitializing]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-seed', seed);
    root.setAttribute('lang', lang);
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [seed, isDark, lang]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {isInitializing ? (
          <AppSkeleton key="skeleton" />
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-screen bg-[var(--md-surface)] md-ambient-canvas text-[var(--md-on-surface)] md-transition"
          >
            {/* Fixed Top Primary Scroll Progress Bar */}
            <div
              role="progressbar"
              aria-label={lang === 'id' ? 'Progres gulir halaman' : 'Page scroll progress'}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(scrollProgress * 100)}
              className="no-print fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
            >
              <div
                className="h-full w-full bg-[var(--md-primary)] origin-left transition-transform duration-75 ease-out"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>

            {/* Strict 3-Zone Top Bar Contract */}
            <header className="sticky top-0 z-40 bg-[var(--md-surface)]/85 backdrop-blur-md border-b border-[var(--md-outline-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark with Official Thin-F Logo */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/brand/itsmefsw_F_mark_v3.png"
              alt="Ferry Surya Windy Monogram F"
              className="w-8 h-8 rounded-[10px] object-contain shrink-0"
            />
            <span>Ferry Surya Windy</span>
          </a>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--md-on-surface-variant)]"
            aria-label="Navigasi Utama"
          >
            <a
              href="#fokus"
              className="hover:text-[var(--md-on-surface)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 md-transition"
            >
              {lang === 'id' ? 'Fokus' : 'Focus'}
            </a>
            <a
              href="#pengalaman"
              className="hover:text-[var(--md-on-surface)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 md-transition"
            >
              {lang === 'id' ? 'Pengalaman' : 'Experience'}
            </a>
            <a
              href="#events"
              className="hover:text-[var(--md-on-surface)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 md-transition"
            >
              {lang === 'id' ? 'Event AMA' : 'Events'}
            </a>
            <a
              href="#konten"
              className="hover:text-[var(--md-on-surface)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 md-transition"
            >
              {lang === 'id' ? 'Konten & Poster' : 'Media'}
            </a>
            <a
              href="#kontak"
              className="hover:text-[var(--md-on-surface)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 md-transition"
            >
              {lang === 'id' ? 'Kontak' : 'Contact'}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setModalSelection({ type: 'cv' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 md-transition"
            >
              <FileText className="w-4 h-4" />
              <span>{lang === 'id' ? 'Ringkasan CV' : 'CV Summary'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Android 17 Material You Expressive Hero Split */}
        <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
          {/* Material You Dynamic Color & Language Bar (below header, inside hero) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--md-on-surface-variant)]">
              <Palette className="w-4 h-4 text-[var(--md-primary)]" />
              <span>Material You Palette</span>
              <span aria-hidden="true">·</span>
              <div className="inline-flex items-center gap-1.5 p-1 rounded-2xl bg-[var(--md-surface-container)]">
                {SEED_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSeed(option.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                      seed === option.id
                        ? 'bg-[var(--md-surface)] text-[var(--md-on-surface)] shadow-xs'
                        : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: option.swatch }}
                    />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center p-1 rounded-2xl bg-[var(--md-surface-container)]">
                <button
                  type="button"
                  onClick={() => setLang('id')}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                    lang === 'id'
                      ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                      : 'text-[var(--md-on-surface-variant)]'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                    lang === 'en'
                      ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                      : 'text-[var(--md-on-surface-variant)]'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="w-9 h-9 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] flex items-center justify-center text-[var(--md-on-surface)] cursor-pointer md-transition"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Section Quick-Jump Strip (keeps sticky header strictly 3-zone) */}
          <nav
            aria-label={lang === 'id' ? 'Navigasi cepat mobile' : 'Mobile quick navigation'}
            className="md:hidden flex items-center gap-2 overflow-x-auto pb-5 -mx-1 px-1"
          >
            {[
              { href: '#fokus', idLabel: 'Fokus', enLabel: 'Focus' },
              { href: '#pengalaman', idLabel: 'Pengalaman', enLabel: 'Experience' },
              { href: '#events', idLabel: 'Event AMA', enLabel: 'Events' },
              { href: '#konten', idLabel: 'Konten', enLabel: 'Media' },
              { href: '#keahlian', idLabel: 'Keahlian & App', enLabel: 'Skills & Apps' },
              { href: '#kontak', idLabel: 'Kontak', enLabel: 'Contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-2xl bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] text-xs font-semibold text-[var(--md-on-surface)] whitespace-nowrap shrink-0 md-transition"
              >
                {lang === 'id' ? item.idLabel : item.enLabel}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Hero Left Column */}
            <div className="lg:col-span-7 rounded-[32px] bg-[var(--md-surface-low)]/90 backdrop-blur-sm md-glass-3d p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-sm font-semibold text-[var(--md-primary)]">
                  {lang === 'id'
                    ? '01. Cryptocurrency Trader · 02. Content Creator · Tangerang, Indonesia'
                    : '01. Cryptocurrency Trader · 02. Content Creator · Tangerang, Indonesia'}
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-balance">
                  Ferry Surya Windy
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-[var(--md-on-surface-variant)] max-w-2xl">
                  {lang === 'id'
                    ? `Trader Cryptocurrency profesional dan Content Creator (@itsmefsw) sekaligus Founder CHVerse (sebelumnya CryptoHunters). Berpengalaman menjembatani ${EXCHANGE_PARTNERS.length} exchange kripto global dan lokal dengan komunitas trader Indonesia melalui eksekusi pasar, konten YouTube & TikTok, serta kemitraan Web3.`
                    : `Professional Cryptocurrency Trader, Content Creator (@itsmefsw), and Founder of CHVerse (formerly CryptoHunters). Connecting ${EXCHANGE_PARTNERS.length} global and Indonesian crypto exchanges with active trading communities through market execution, YouTube & TikTok content, and Web3 partnerships.`}
                </p>

                {/* Primary & Secondary Focus Highlights (Clean Tonal Surfaces, No Pills) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="rounded-[22px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-4 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] flex items-center justify-center shrink-0">
                      <CandlestickChart className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium opacity-80">
                        {lang === 'id' ? 'Fokus Utama #1' : 'Primary Focus #1'}
                      </p>
                      <p className="text-sm font-bold truncate">Cryptocurrency Trader</p>
                    </div>
                  </div>

                  <div className="rounded-[22px] bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] p-4 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--md-surface)] text-[var(--md-primary)] flex items-center justify-center shrink-0">
                      <Video className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium opacity-80">
                        {lang === 'id' ? 'Fokus Kedua #2' : 'Secondary Focus #2'}
                      </p>
                      <p className="text-sm font-bold truncate">Content Creator & KOL</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Row + Quick Social Icons */}
              <div className="flex flex-wrap items-center justify-between gap-5 pt-4 border-t border-[var(--md-outline-subtle)]">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#pengalaman"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
                  >
                    <span>{lang === 'id' ? 'Lihat Pengalaman Exchange' : 'Explore Exchange Work'}</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#kontak"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-[var(--md-on-surface)] text-sm font-semibold whitespace-nowrap shrink-0 md-transition"
                  >
                    <span>{lang === 'id' ? 'Hubungi Saya' : 'Contact Me'}</span>
                  </a>
                </div>

                {/* Quick Official Social Icons Strip */}
                <div className="flex flex-wrap items-center gap-2">
                  {SOCIAL_LINKS.slice(0, 7).map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${social.platform}: ${social.handle}`}
                      aria-label={`${social.platform} ${social.handle}`}
                      className="w-10 h-10 rounded-2xl bg-[var(--md-surface)] hover:scale-105 flex items-center justify-center md-transition"
                    >
                      <SocialBrandIcon id={social.id} className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Hero Right Column: Real Uploaded Portrait in Material You 3D Frame */}
            <div className="lg:col-span-5 rounded-[32px] bg-[var(--md-primary-container)] md-glass-3d p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-[24px] overflow-hidden bg-[var(--md-surface-high)]">
                {!photoError ? (
                  <img
                    src={PROFILE_DATA.photoUrl}
                    alt="Potret profesional Ferry Surya Windy"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white p-6">
                    <User className="w-16 h-16 opacity-80" />
                    <p className="text-lg font-bold">Ferry Surya Windy</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-medium opacity-85">
                    Founder CHVerse · @itsmefsw
                  </p>
                  <p className="text-sm font-semibold mt-0.5">
                    {lang === 'id' ? PROFILE_DATA.birthPlaceDate : PROFILE_DATA.birthPlaceDateEn}
                  </p>
                </div>
              </div>

              {/* Official Exchange Logo Quick Preview Row inside Portrait Card */}
              <div className="flex items-center justify-between gap-3 px-2 py-1">
                <span className="text-xs font-semibold text-[var(--md-on-primary-container)] whitespace-nowrap">
                  {lang === 'id' ? 'Mitra Exchange:' : 'Exchange Partners:'}
                </span>
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {EXCHANGE_PARTNERS.slice(0, 6).map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => setModalSelection({ type: 'exchange', item: ex })}
                      title={ex.listedAs}
                      aria-label={ex.listedAs}
                      className="rounded-xl hover:scale-105 cursor-pointer md-transition shrink-0"
                    >
                      <ExchangeOfficialLogo id={ex.id} className="w-8 h-8" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column Metric Strip directly below Hero split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {[
              {
                value: String(EXCHANGE_PARTNERS.length),
                title: lang === 'id' ? 'Crypto Exchange Resmi' : 'Official Crypto Exchanges',
                subtitle: 'LBank · Binance · Bybit · BingX · MEXC',
              },
              {
                value: '35+',
                title: lang === 'id' ? 'Event & AMA di LBank' : 'Events & AMAs with LBank',
                subtitle: '16 Ep. TRABAS · Binance Live · Tokenomy',
              },
              {
                value: String(CHVERSE_CHANNELS.length),
                title: lang === 'id' ? 'Kanal & Hub CHVerse' : 'CHVerse Channels & Hub',
                subtitle: 'CHVerse · @CHVerse_AM · Trading · Link3',
              },
              {
                value: `10+ ${lang === 'id' ? 'Thn' : 'Yrs'}`,
                title: lang === 'id' ? 'Pengalaman Lintas Industri' : 'Cross-Industry Track Record',
                subtitle: 'CHVerse · Bullets · CFUND · Visionet',
              },
            ].map((metric, index) => (
              <motion.div
                key={metric.subtitle}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                transition={{
                  duration: 0.36,
                  delay: 0.06 * index,
                  ease: [0.16, 1, 0.3, 1],
                  scale: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
                }}
                className="rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] p-5 sm:p-6 transition-colors duration-150"
              >
                <p className="text-3xl font-bold font-mono-num text-[var(--md-primary)]">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold mt-1">{metric.title}</p>
                <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                  {metric.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <MaterialDivider variant="scallop" />

        {/* Section 1: Trader & Content Creator Focus */}
        <TraderCreatorSection
          lang={lang}
          onSelectCollaborationTopic={setSelectedCollaborationTopic}
        />

        <MaterialDivider variant="diamond" />

        {/* Section 2: Exchange & Corporate Work Experience */}
        <ExperienceSection
          lang={lang}
          onSelect={setModalSelection}
          activeSkill={activeSkill}
          highlightedIds={highlightedIds}
          onClearSkill={() => {
            setHoveredSkill(null);
            setPinnedSkill(null);
          }}
        />

        <MaterialDivider variant="trio" />

        {/* Section 2B: Static Affiliate Trading Volume Overview */}
        <AffiliateVolumeSection lang={lang} />

        <MaterialDivider variant="squircle" />

        {/* Section 3: Exchange Events, AMAs & Live Trading Archive */}
        <ExchangeEventsSection lang={lang} />

        <MaterialDivider variant="trio" />

        {/* Section 4: Featured Content, Embedded YouTube & Official Posters */}
        <FeaturedContentSection lang={lang} />

        <MaterialDivider variant="scallop" />

        {/* Section 5: Partner Proof & Collaboration Highlights */}
        <SocialProofSection
          lang={lang}
          onSelectCollaborationTopic={setSelectedCollaborationTopic}
        />

        <MaterialDivider variant="diamond" />

        {/* Section 6: Skills, Certifications & Education */}
        <SkillsEducationSection
          lang={lang}
          activeSkill={activeSkill}
          pinnedSkill={pinnedSkill}
          onHoverSkill={setHoveredSkill}
          onTogglePinSkill={handleTogglePinSkill}
        />

        <MaterialDivider variant="squircle" />

        {/* Section 7 & 8: Official Social Media Hub, Share Card & Direct Contact */}
        <SocialAndContactSection lang={lang} selectedTopic={selectedCollaborationTopic} />
      </main>

      <footer className="border-t border-[var(--md-outline-subtle)] pt-10 pb-24 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-4 text-xs leading-relaxed text-[var(--md-on-surface-variant)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-normal text-[var(--md-on-surface-variant)]">
              © {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved. · Karawaci, Tangerang, Indonesia
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={PROFILE_DATA.personalLink3Url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--md-on-surface-variant)] footer-link-fade"
              >
                link3.to/itsmeferry
              </a>
              <a
                href={PROFILE_DATA.chverseLink3Url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--md-on-surface-variant)] footer-link-fade"
              >
                link3.to/chverse
              </a>
              <a
                href={PROFILE_DATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--md-on-surface-variant)] footer-link-fade"
              >
                LinkedIn
              </a>
              <button
                type="button"
                onClick={() => setModalSelection({ type: 'cv' })}
                className="font-medium text-[var(--md-on-surface-variant)] cursor-pointer footer-link-fade"
              >
                {lang === 'id' ? 'Cetak Ringkasan CV' : 'Print CV Summary'}
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-1 border-t border-[var(--md-outline-subtle)]/50">
            <a
              href={PROFILE_DATA.brandIconPackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-normal text-[var(--md-on-surface-variant)] footer-link-fade"
            >
              F Launcher Icon Pack
            </a>
          </div>
        </div>
      </footer>

      <ExperienceDetailModal
        selection={modalSelection}
        lang={lang}
        onClose={() => setModalSelection(null)}
      />

      {/* Gemini-Style Minimalist Circular Back-to-Top Button (> 500px scroll) */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 12 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
            title={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
            className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-10 h-10 rounded-full bg-[var(--md-surface)]/95 dark:bg-[var(--md-surface-high)]/95 hover:bg-[var(--md-surface-container)] text-[var(--md-on-surface)] border border-[var(--md-outline)]/65 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.45)] flex items-center justify-center cursor-pointer transition-colors duration-150"
          >
            <ArrowUp className="w-[18px] h-[18px]" strokeWidth={2.1} />
          </motion.button>
        )}
      </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
