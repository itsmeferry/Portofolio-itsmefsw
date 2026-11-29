import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CORPORATE_EXPERIENCE,
  EXCHANGE_PARTNERS,
  Lang,
  PROFILE_DATA,
} from '../data/portfolioData';
import { CorporateOfficialLogo, ExchangeOfficialLogo } from './BrandIcons';
import { ModalSelection } from './ExperienceDetailModal';

interface ExperienceSectionProps {
  lang: Lang;
  onSelect: (selection: ModalSelection) => void;
  activeSkill?: string | null;
  highlightedIds?: string[];
  onClearSkill?: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  lang,
  onSelect,
  activeSkill = null,
  highlightedIds = [],
  onClearSkill,
}) => {
  const [filter, setFilter] = useState<'all' | 'exchanges' | 'corporate'>('all');
  const hasHighlight = highlightedIds.length > 0;

  return (
    <section id="pengalaman" className="py-14 sm:py-18">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Rekam Jejak & Kemitraan' : 'Track Record & Partnerships'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Pengalaman Exchange Kripto & Perjalanan Karier Korporasi'
              : 'Crypto Exchange Partnerships & Corporate Experience'}
          </h2>
        </div>

        <div
          className="inline-flex items-center p-1.5 rounded-[20px] bg-[var(--md-surface-container)] self-start md:self-auto"
          role="tablist"
          aria-label={lang === 'id' ? 'Filter pengalaman' : 'Filter experience'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-[14px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              filter === 'all'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            {lang === 'id' ? 'Semua' : 'All'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'exchanges'}
            onClick={() => setFilter('exchanges')}
            className={`px-4 py-2 rounded-[14px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              filter === 'exchanges'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            {lang === 'id'
              ? `Exchange (${EXCHANGE_PARTNERS.length})`
              : `Exchanges (${EXCHANGE_PARTNERS.length})`}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'corporate'}
            onClick={() => setFilter('corporate')}
            className={`px-4 py-2 rounded-[14px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              filter === 'corporate'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            {lang === 'id'
              ? `Pengalaman Kerja (${CORPORATE_EXPERIENCE.length})`
              : `Work Experience (${CORPORATE_EXPERIENCE.length})`}
          </button>
        </div>
      </div>

      {hasHighlight && activeSkill && (
        <div className="mb-8 px-5 py-3.5 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>
            {lang === 'id' ? 'Menyorot pengalaman terkait keahlian:' : 'Highlighting experience related to:'}{' '}
            <strong>{activeSkill}</strong>
          </span>
          {onClearSkill && (
            <button
              type="button"
              onClick={onClearSkill}
              className="text-xs font-semibold underline underline-offset-2 cursor-pointer"
            >
              {lang === 'id' ? 'Tampilkan Semua Normal' : 'Clear Highlight'}
            </button>
          )}
        </div>
      )}

      {/* Exchange Partners Grid with Official Exchange Logos */}
      {(filter === 'all' || filter === 'exchanges') && (
        <div className="mb-14">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold tracking-tight">
              {lang === 'id'
                ? 'Mitra & Aktivitas Trading Exchange Kripto'
                : 'Cryptocurrency Exchange Partners'}
            </h3>
            <p className="text-xs text-[var(--md-on-surface-variant)]">
              {lang === 'id' ? 'Klik kartu untuk detail peran' : 'Select card for role details'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXCHANGE_PARTNERS.map((ex) => {
              const isHighlighted = highlightedIds.includes(ex.id);
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onSelect({ type: 'exchange', item: ex })}
                  className={`text-left group rounded-[24px] p-5 flex flex-col justify-between gap-5 cursor-pointer md-transition ${
                    hasHighlight
                      ? isHighlighted
                        ? 'bg-[var(--md-primary-container)]/55 ring-2 ring-[var(--md-primary)]'
                        : 'bg-[var(--md-surface-low)] opacity-45 hover:opacity-100'
                      : 'bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <ExchangeOfficialLogo id={ex.id} className="w-12 h-12 shrink-0" />
                    <ArrowUpRight className="w-4 h-4 text-[var(--md-on-surface-variant)] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md-transition" />
                  </div>

                  <div>
                    <p className="text-xs text-[var(--md-on-surface-variant)] mb-1">
                      {ex.tier} · {ex.region}
                    </p>
                    <h4 className="text-lg font-bold tracking-tight">{ex.listedAs}</h4>
                    <p className="text-xs font-semibold text-[var(--md-primary)] mt-1">
                      {lang === 'id' ? ex.eventBadgeId : ex.eventBadgeEn}
                    </p>
                    <p className="text-sm text-[var(--md-on-surface-variant)] mt-1.5 line-clamp-2">
                      {lang === 'id' ? ex.roleId : ex.roleEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Corporate, Exchange Security (BEI), Media & IT Career Timeline */}
      {(filter === 'all' || filter === 'corporate') && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold tracking-tight">
                {lang === 'id'
                  ? 'Pengalaman Kerja (Sinkronisasi LinkedIn & CV)'
                  : 'Work Experience (Synced with LinkedIn & CV)'}
              </h3>
              <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                {lang === 'id'
                  ? 'Dipisahkan antara posisi Crypto/Exchange/Web3 dan karier IT & korporasi'
                  : 'Grouped across Crypto/Exchange/Web3 leadership and Corporate/IT roles'}
              </p>
            </div>
            <a
              href={PROFILE_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--md-primary)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{lang === 'id' ? 'Lihat LinkedIn Lengkap' : 'Full History on LinkedIn'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {(['crypto', 'corporate'] as const).map((groupCat) => {
            const jobs = CORPORATE_EXPERIENCE.filter((j) => j.category === groupCat);
            if (jobs.length === 0) return null;
            return (
              <div key={groupCat} className="space-y-4">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--md-outline-subtle)] pb-2.5">
                  <h4 className="text-sm font-semibold text-[var(--md-primary)]">
                    {groupCat === 'crypto'
                      ? lang === 'id'
                        ? `Web3, Exchange & Blockchain (${jobs.length})`
                        : `Web3, Exchanges & Blockchain (${jobs.length})`
                      : lang === 'id'
                        ? `IT Infrastructure, Jaringan & Pasar Modal (${jobs.length})`
                        : `IT Infrastructure, Network & Capital Market (${jobs.length})`}
                  </h4>
                  <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">
                    {groupCat === 'crypto' ? '2018 – Present' : '2010 – 2018'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {jobs.map((job) => {
                    const isHighlighted = highlightedIds.includes(job.id);
                    return (
                      <button
                        key={job.id}
                        type="button"
                        onClick={() => onSelect({ type: 'corporate', item: job })}
                        className={`text-left group rounded-[24px] p-6 flex items-start gap-4 cursor-pointer md-transition ${
                          hasHighlight
                            ? isHighlighted
                              ? 'bg-[var(--md-primary-container)]/55 ring-2 ring-[var(--md-primary)]'
                              : 'bg-[var(--md-surface-low)] opacity-45 hover:opacity-100'
                            : 'bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)]'
                        }`}
                      >
                        <CorporateOfficialLogo logoKey={job.logoKey} className="w-12 h-12 shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)] truncate">
                              {job.period} · {job.location}
                            </p>
                            <ArrowUpRight className="w-4 h-4 text-[var(--md-on-surface-variant)] opacity-60 group-hover:opacity-100 shrink-0 md-transition" />
                          </div>
                          <h5 className="text-lg font-bold tracking-tight mt-1">{job.company}</h5>
                          <p className="text-sm font-semibold text-[var(--md-primary)] mt-0.5">
                            {lang === 'id' ? job.roleId : job.roleEn}
                          </p>
                          <p className="text-sm text-[var(--md-on-surface-variant)] mt-2 line-clamp-2">
                            {lang === 'id' ? job.summaryId : job.summaryEn}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
