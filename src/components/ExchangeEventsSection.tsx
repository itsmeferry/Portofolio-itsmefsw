import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, ChevronDown, ChevronUp, LayoutGrid, ListOrdered, Mic } from 'lucide-react';
import {
  EXCHANGE_EVENTS,
  EventCategory,
  Lang,
  PROFILE_DATA,
} from '../data/portfolioData';
import { ExchangeOfficialLogo } from './BrandIcons';

interface ExchangeEventsSectionProps {
  lang: Lang;
}

type CategoryFilter = 'all' | EventCategory;
type ViewMode = 'grid' | 'timeline';

const CATEGORY_TABS: {
  id: CategoryFilter;
  labelId: string;
  labelEn: string;
  shortId: string;
  shortEn: string;
}[] = [
  {
    id: 'all',
    labelId: 'Semua Aktivitas',
    labelEn: 'All Activity',
    shortId: 'Semua',
    shortEn: 'All',
  },
  {
    id: 'ama',
    labelId: 'AMA & Proyek Web3',
    labelEn: 'AMAs & Web3 Projects',
    shortId: 'AMA',
    shortEn: 'AMA',
  },
  {
    id: 'trabar',
    labelId: 'TRABAR & Live Trading',
    labelEn: 'TRABAR & Live Trading',
    shortId: 'TRABAR & Trading',
    shortEn: 'TRABAR & Trading',
  },
  {
    id: 'chverse_event',
    labelId: 'Event Resmi CHVerse',
    labelEn: 'Official CHVerse Events',
    shortId: 'Event Resmi CHVerse',
    shortEn: 'Official CHVerse',
  },
  {
    id: 'cooperation',
    labelId: 'Kerjasama & Kemitraan',
    labelEn: 'Partnerships & Collabs',
    shortId: 'Kerjasama',
    shortEn: 'Partnership',
  },
];

const INITIAL_GRID_CAP = 9;

export const ExchangeEventsSection: React.FC<ExchangeEventsSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeYear, setActiveYear] = useState<string>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showAll, setShowAll] = useState<boolean>(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: EXCHANGE_EVENTS.length,
      ama: 0,
      trabar: 0,
      chverse_event: 0,
      cooperation: 0,
    };
    for (const evt of EXCHANGE_EVENTS) {
      counts[evt.category] += 1;
    }
    return counts;
  }, []);

  const availableYears = useMemo(() => {
    const set = new Set<string>();
    for (const evt of EXCHANGE_EVENTS) {
      set.add(evt.sortDate.slice(0, 4));
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, []);

  const filteredEvents = useMemo(() => {
    return EXCHANGE_EVENTS.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchYear = activeYear === 'all' || item.sortDate.startsWith(activeYear);
      return matchCategory && matchYear;
    });
  }, [activeCategory, activeYear]);

  const isUnfiltered = activeCategory === 'all' && activeYear === 'all';
  const shouldCap = isUnfiltered && viewMode === 'grid' && !showAll && filteredEvents.length > INITIAL_GRID_CAP;
  const visibleEvents = shouldCap ? filteredEvents.slice(0, INITIAL_GRID_CAP) : filteredEvents;

  const groupedByYear = useMemo(() => {
    const map = new Map<string, typeof filteredEvents>();
    for (const evt of filteredEvents) {
      const yr = evt.sortDate.slice(0, 4);
      const list = map.get(yr);
      if (list) {
        list.push(evt);
      } else {
        map.set(yr, [evt]);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filteredEvents]);

  const getCategoryMeta = (cat: EventCategory) => {
    const tab = CATEGORY_TABS.find((t) => t.id === cat);
    if (!tab) return cat;
    return lang === 'id' ? tab.shortId : tab.shortEn;
  };

  return (
    <section id="events" className="py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id'
              ? 'Arsip Kronologis AMA, TRABAR, Event CHVerse & Kerjasama'
              : 'Chronological Archive · AMAs, TRABAR, CHVerse Events & Collabs'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Rekam Jejak Event, AMA & Kolaborasi Lintas Tahun'
              : 'Chronological Track Record of Events, AMAs & Partnerships'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <a
            href="https://t.me/CHVerse_AM"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-[var(--md-on-surface)] text-sm font-semibold whitespace-nowrap shrink-0 md-transition"
          >
            <span>@CHVerse_AM</span>
            <ArrowUpRight className="w-4 h-4 text-[var(--md-primary)]" />
          </a>

          <a
            href={PROFILE_DATA.personalLink3Url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-90 md-transition"
          >
            <Mic className="w-4 h-4" />
            <span>{lang === 'id' ? 'Arsip Link3' : 'Link3 Archive'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Featured Spotlight Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
        <div className="lg:col-span-7 rounded-[28px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <ExchangeOfficialLogo id="lbank" className="w-14 h-14 shrink-0" />
            <div>
              <p className="text-xs font-semibold opacity-80">
                {lang === 'id' ? 'Business Development & Live Series' : 'Business Development & Live Series'}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                {lang === 'id'
                  ? '16 Ep. TRABAS · 35+ Event & AMA LBank'
                  : '16 TRABAS Eps · 35+ LBank Events & AMAs'}
              </h3>
              <p className="text-sm opacity-90 mt-1.5 max-w-xl">
                {lang === 'id'
                  ? 'Memimpin 16 episode Trading Bareng (TRABAR/TRABAS), Voice AMA resmi, serta tur 20+ AMA komunitas kripto Indonesia sebagai BD LBank Indonesia.'
                  : 'Led 16 episodes of Trading Bareng (TRABAR/TRABAS), official Voice AMAs, and 20+ Indonesian community AMA tours as LBank Indonesia BD.'}
              </p>
            </div>
          </div>

          <a
            href="https://t.me/CHVerse/4493"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
          >
            <span>{lang === 'id' ? 'Lihat TRABAS Ep.16' : 'View TRABAS Ep.16'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="lg:col-span-5 rounded-[28px] bg-[var(--md-tertiary-container)] text-[var(--md-on-tertiary-container)] p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <ExchangeOfficialLogo id="tokenomy" className="w-12 h-12 shrink-0" />
            <div>
              <p className="text-xs font-semibold opacity-80">Tokenomy Terbukti Cuan Ep. 1</p>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                {lang === 'id' ? 'Live Trading +35% dalam 3 Hari' : 'Live Trading +35% in 3 Days'}
              </h3>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 pt-3 border-t border-current/15">
            <span className="text-xs font-mono-num opacity-85">
              6+ Webinar · Tokenomy Academy 33
            </span>
            <a
              href="https://t.me/tokenomyinfo/911"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold hover:underline whitespace-nowrap shrink-0"
            >
              <span>{lang === 'id' ? 'Rekaman' : 'Recap'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Category Separation Tabs + Year & View Controls */}
      <div className="rounded-[24px] bg-[var(--md-surface-low)] p-4 sm:p-5 mb-8 space-y-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={lang === 'id' ? 'Kategori event dan kerjasama' : 'Event and partnership category'}
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            const count = categoryCounts[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(tab.id);
                  setShowAll(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                  isActive
                    ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                    : 'bg-[var(--md-surface)] text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                }`}
              >
                <span>{lang === 'id' ? tab.labelId : tab.labelEn}</span>
                <span
                  className={`font-mono-num text-[11px] ${
                    isActive ? 'opacity-90' : 'text-[var(--md-primary)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--md-outline-subtle)]">
          {/* Chronological Year Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--md-on-surface-variant)] mr-1">
              <Calendar className="w-3.5 h-3.5 text-[var(--md-primary)]" />
              <span>{lang === 'id' ? 'Urutan Tahun:' : 'Year:'}</span>
            </span>
            <button
              type="button"
              onClick={() => setActiveYear('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                activeYear === 'all'
                  ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
                  : 'text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface)] hover:text-[var(--md-on-surface)]'
              }`}
            >
              {lang === 'id' ? 'Semua' : 'All'}
            </button>
            {availableYears.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setActiveYear(year)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono-num font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                  activeYear === year
                    ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
                    : 'text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface)] hover:text-[var(--md-on-surface)]'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          {/* Grid vs Chronological Timeline Mode */}
          <div className="inline-flex items-center p-1 rounded-2xl bg-[var(--md-surface-container)]">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                viewMode === 'grid'
                  ? 'bg-[var(--md-surface)] text-[var(--md-on-surface)] shadow-xs'
                  : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Grid Kartu' : 'Cards'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                viewMode === 'timeline'
                  ? 'bg-[var(--md-surface)] text-[var(--md-on-surface)] shadow-xs'
                  : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
              }`}
            >
              <ListOrdered className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Timeline Kronologis' : 'Timeline'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty Guard */}
      {filteredEvents.length === 0 ? (
        <div className="rounded-[24px] bg-[var(--md-surface-low)] p-8 text-center">
          <p className="text-sm text-[var(--md-on-surface-variant)]">
            {lang === 'id'
              ? 'Tidak ada arsip pada kombinasi kategori dan tahun ini.'
              : 'No archived events match this category and year filter.'}
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleEvents.map((evt, index) => (
              <motion.a
                key={evt.id}
                href={evt.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(index * 0.03, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-[var(--md-surface-container)]">
                    {evt.posterUrl ? (
                      <>
                        <img
                          src={evt.posterUrl}
                          alt={lang === 'id' ? evt.titleId : evt.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] md-transition"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-5 bg-gradient-to-br from-[var(--md-primary-container)]/75 via-[var(--md-surface-container)] to-[var(--md-secondary-container)]/65 text-center">
                        <ExchangeOfficialLogo id={evt.exchangeId} className="w-12 h-12 shadow-sm" />
                        <div className="max-w-full px-2">
                          <p className="text-xs font-bold tracking-tight text-[var(--md-on-surface)] truncate">
                            {evt.exchangeName}
                          </p>
                          <p className="text-[11px] font-medium text-[var(--md-on-surface-variant)] truncate mt-0.5">
                            {evt.format}
                          </p>
                        </div>
                      </div>
                    )}
                    <span className="absolute bottom-2.5 left-3.5 px-2.5 py-1 rounded-xl bg-black/55 backdrop-blur-xs text-[11px] font-mono-num font-semibold text-white">
                      {evt.dateLabel}
                    </span>
                  </div>

                  <div className="p-6 space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ExchangeOfficialLogo id={evt.exchangeId} className="w-11 h-11 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[var(--md-primary)] truncate">
                            {evt.exchangeName}
                          </p>
                          <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)] truncate">
                            {evt.dateLabel} · {getCategoryMeta(evt.category)}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--md-on-surface-variant)] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 md-transition" />
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition">
                        {lang === 'id' ? evt.titleId : evt.titleEn}
                      </h3>
                      <p className="text-sm text-[var(--md-on-surface-variant)] mt-2 line-clamp-3 leading-relaxed">
                        {lang === 'id' ? evt.summaryId : evt.summaryEn}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mx-6 mb-6 pt-3 border-t border-[var(--md-outline-subtle)] flex items-center justify-between gap-2 text-xs text-[var(--md-on-surface-variant)]">
                  <span className="truncate">{evt.format}</span>
                  {evt.highlightMetric && (
                    <span className="font-mono-num font-semibold text-[var(--md-primary)] shrink-0">
                      {evt.highlightMetric}
                    </span>
                  )}
                </div>
              </motion.a>
            ))}
          </div>

          {isUnfiltered && filteredEvents.length > INITIAL_GRID_CAP && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[22px] bg-[var(--md-surface-low)] px-6 py-4">
              <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] font-mono-num">
                {lang === 'id'
                  ? `Menampilkan ${visibleEvents.length} dari ${filteredEvents.length} arsip terverifikasi (terurut terbaru)`
                  : `Showing ${visibleEvents.length} of ${filteredEvents.length} verified records (newest first)`}
              </p>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 md-transition"
              >
                <span>
                  {showAll
                    ? lang === 'id'
                      ? 'Ringkas Tampilan'
                      : 'Show Fewer'
                    : lang === 'id'
                      ? `Lihat Semua ${filteredEvents.length} Event`
                      : `Show All ${filteredEvents.length} Events`}
                </span>
                {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          )}
        </>
      ) : (
        /* Clean Chronological Timeline View Grouped by Year */
        <div className="space-y-8">
          {groupedByYear.map(([year, items]) => (
            <div key={year} className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-2 border-b border-[var(--md-outline-subtle)]">
                <h3 className="text-2xl font-bold font-mono-num tracking-tight text-[var(--md-primary)]">
                  {year}
                </h3>
                <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">
                  {items.length} {lang === 'id' ? 'kegiatan tercatat' : 'logged records'}
                </span>
              </div>

              <div className="divide-y divide-[var(--md-outline-subtle)]">
                {items.map((evt) => (
                  <a
                    key={evt.id}
                    href={evt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-4 first:pt-3 last:pb-1 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 min-w-0 flex-1">
                      <ExchangeOfficialLogo id={evt.exchangeId} className="w-10 h-10 shrink-0 mt-0.5" />
                      <div className="min-w-0 space-y-1 flex-1">
                        <p className="text-xs text-[var(--md-on-surface-variant)] flex flex-wrap items-center gap-1.5">
                          <span className="font-mono-num font-semibold text-[var(--md-on-surface)]">
                            {evt.dateLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[var(--md-primary)]">
                            {getCategoryMeta(evt.category)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{evt.exchangeName}</span>
                        </p>
                        <h4 className="text-base font-bold tracking-tight group-hover:text-[var(--md-primary)] md-transition">
                          {lang === 'id' ? evt.titleId : evt.titleEn}
                        </h4>
                        <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] leading-relaxed max-w-3xl">
                          {lang === 'id' ? evt.summaryId : evt.summaryEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2.5 shrink-0 pl-13 sm:pl-0">
                      <div className="w-32 aspect-video rounded-xl overflow-hidden bg-[var(--md-surface-container)] border border-[var(--md-outline-subtle)] hidden sm:flex items-center justify-center">
                        {evt.posterUrl ? (
                          <img
                            src={evt.posterUrl}
                            alt={lang === 'id' ? evt.titleId : evt.titleEn}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center group-hover:scale-[1.04] md-transition"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--md-surface-container)] to-[var(--md-primary-container)]/35">
                            <ExchangeOfficialLogo id={evt.exchangeId} className="w-8 h-8" />
                          </div>
                        )}
                      </div>
                      {evt.highlightMetric && (
                        <span className="text-xs font-mono-num font-semibold text-[var(--md-primary)] whitespace-nowrap">
                          {evt.highlightMetric}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-primary)] whitespace-nowrap md-transition">
                        <span>{evt.format.split('·')[0].trim()}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
