import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mic } from 'lucide-react';
import { EXCHANGE_EVENTS, Lang, PROFILE_DATA } from '../data/portfolioData';
import { ExchangeOfficialLogo } from './ExchangeLogos';

interface ExchangeEventsSectionProps {
  lang: Lang;
}

const EVENT_FILTERS = [
  { id: 'all', labelId: 'Semua Event', labelEn: 'All Events' },
  { id: 'lbank', labelId: 'LBank (35+)', labelEn: 'LBank (35+)' },
  { id: 'binance', labelId: 'Binance', labelEn: 'Binance' },
  { id: 'bybit', labelId: 'Bybit', labelEn: 'Bybit' },
  { id: 'okx', labelId: 'OKX', labelEn: 'OKX' },
  { id: 'tokenomy', labelId: 'Tokenomy (6+)', labelEn: 'Tokenomy (6+)' },
  { id: 'local', labelId: 'Tokocrypto · Reku · Bitget', labelEn: 'Tokocrypto · Reku · Bitget' },
] as const;

type EventFilterId = (typeof EVENT_FILTERS)[number]['id'];

export const ExchangeEventsSection: React.FC<ExchangeEventsSectionProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<EventFilterId>('all');

  const filteredEvents = EXCHANGE_EVENTS.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'local') {
      return ['tokocrypto', 'reku', 'bitget'].includes(item.exchangeId);
    }
    return item.exchangeId === activeFilter;
  });

  return (
    <section id="events" className="py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Arsip Event, AMA & Live Trading' : 'Exchange Events, AMAs & Live Sessions'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Rekam Jejak Event di Berbagai Exchange Global & Lokal'
              : 'Live Events, AMAs & Trading Sessions Across Exchanges'}
          </h2>
        </div>

        <a
          href={PROFILE_DATA.personalLink3Url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-sm font-semibold whitespace-nowrap shrink-0 self-start lg:self-auto hover:opacity-90 md-transition"
        >
          <Mic className="w-4 h-4" />
          <span>{lang === 'id' ? 'Arsip Lengkap di Link3' : 'Full Archive on Link3'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Featured Spotlight Banner: LBank 35+ Events & Tokenomy +35% Live Trading */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
        <div className="lg:col-span-7 rounded-[28px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <ExchangeOfficialLogo id="lbank" className="w-14 h-14 shrink-0" />
            <div>
              <p className="text-xs font-semibold opacity-80">
                {lang === 'id' ? 'Sorotan Kolaborasi Exchange' : 'Featured Exchange Partnership'}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
                {lang === 'id'
                  ? '35+ Event & AMA bersama LBank Exchange'
                  : '35+ Events & AMAs with LBank Exchange'}
              </h3>
              <p className="text-sm opacity-90 mt-1.5 max-w-xl">
                {lang === 'id'
                  ? 'Rangkaian kolaborasi Voice AMA Telegram, kampanye listing proyek baru, dan edukasi trader aktif bersama tim LBank.'
                  : 'Series of official Telegram Voice AMAs, token listing campaigns, and active trader onboarding with the LBank team.'}
              </p>
            </div>
          </div>

          <a
            href="https://t.me/CHVerse/2464"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
          >
            <span>{lang === 'id' ? 'Lihat Voice AMA' : 'View Voice AMA'}</span>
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

      {/* Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 mb-8"
        role="tablist"
        aria-label={lang === 'id' ? 'Filter event exchange' : 'Filter exchange events'}
      >
        {EVENT_FILTERS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                isActive
                  ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                  : 'bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
              }`}
            >
              {lang === 'id' ? tab.labelId : tab.labelEn}
            </button>
          );
        })}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvents.map((evt, index) => (
          <motion.a
            key={evt.id}
            href={evt.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.3,
              delay: Math.min(index * 0.04, 0.24),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition"
          >
            <div>
              {evt.posterUrl && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--md-surface-container)]">
                  <img
                    src={evt.posterUrl}
                    alt={lang === 'id' ? evt.titleId : evt.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] md-transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>
              )}

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <ExchangeOfficialLogo id={evt.exchangeId} className="w-11 h-11 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--md-primary)] truncate">
                        {evt.exchangeName}
                      </p>
                      <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)] truncate">
                        {evt.dateLabel}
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
    </section>
  );
};
