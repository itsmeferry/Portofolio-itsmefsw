import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, ShieldCheck, TrendingUp, Users, Wallet } from 'lucide-react';
import {
  AFFILIATE_TRADING_VOLUMES,
  AFFILIATE_VOLUME_SUMMARY,
  Lang,
} from '../data/portfolioData';
import { ExchangeOfficialLogo } from './BrandIcons';

interface AffiliateVolumeSectionProps {
  lang: Lang;
}

export const AffiliateVolumeSection: React.FC<AffiliateVolumeSectionProps> = ({ lang }) => {
  return (
    <section id="volume-afiliasi" className="py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] inline-flex items-center gap-1.5 mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {lang === 'id'
                ? 'Portofolio Volume Trading Afiliasi · Mitra Exchange Resmi'
                : 'Affiliate Trading Volume Portfolio · Partner Exchange Track Record'}
            </span>
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Statistik Akumulasi Volume & Jaringan Trader Afiliasi'
              : 'Cumulative Affiliate Trading Volume & Trader Network'}
          </h2>
          <p className="text-sm text-[var(--md-on-surface-variant)] mt-2.5">
            {lang === 'id'
              ? 'Ringkasan metrik performa afiliasi Spot, Futures, dan jaringan referral lintas exchange mitra resmi.'
              : 'Summary of Spot, Futures, and multi-tier referral network performance across official partner exchanges.'}
          </p>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 self-start lg:self-auto shrink-0">
          <div className="rounded-[20px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] px-4 py-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold opacity-80">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'id' ? 'Total Volume' : 'Total Volume'}</span>
            </div>
            <p className="text-base sm:text-lg font-bold font-mono-num mt-1 whitespace-nowrap">
              {AFFILIATE_VOLUME_SUMMARY.totalTrackedVolumeUsdt}
            </p>
          </div>

          <div className="rounded-[20px] bg-[var(--md-surface-low)] border border-[var(--md-outline-subtle)] px-4 py-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--md-on-surface-variant)]">
              <Users className="w-3.5 h-3.5 text-[var(--md-primary)] shrink-0" />
              <span>{lang === 'id' ? 'Total Referral' : 'Total Referrals'}</span>
            </div>
            <p className="text-base sm:text-lg font-bold font-mono-num text-[var(--md-on-surface)] mt-1 whitespace-nowrap">
              {AFFILIATE_VOLUME_SUMMARY.totalReferralsAndInvitees}
            </p>
          </div>

          <div className="rounded-[20px] bg-[var(--md-surface-low)] border border-[var(--md-outline-subtle)] px-4 py-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--md-on-surface-variant)]">
              <BarChart3 className="w-3.5 h-3.5 text-[var(--md-primary)] shrink-0" />
              <span>{lang === 'id' ? 'Mitra Bursa' : 'Exchanges'}</span>
            </div>
            <p className="text-base sm:text-lg font-bold font-mono-num text-[var(--md-on-surface)] mt-1 whitespace-nowrap">
              {AFFILIATE_VOLUME_SUMMARY.verifiedExchangesCount} Exchange
            </p>
          </div>
        </div>
      </div>

      {/* Clean Static Card Grid (Text + Official Exchange Iconography Only) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {AFFILIATE_TRADING_VOLUMES.map((vol, index) => (
          <motion.article
            key={vol.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.3,
              delay: Math.min(index * 0.04, 0.2),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="rounded-[26px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] border border-[var(--md-outline-subtle)] p-6 flex flex-col justify-between gap-5 md-transition"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <ExchangeOfficialLogo id={vol.exchangeId} className="w-12 h-12 shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight truncate">
                    {vol.exchangeName}
                  </h3>
                  <p className="text-xs text-[var(--md-on-surface-variant)] truncate">
                    {vol.roleLabel}
                  </p>
                </div>
              </div>

              <div className="rounded-[18px] bg-[var(--md-surface)] border border-[var(--md-outline-subtle)]/75 p-4">
                <p className="text-2xl font-bold font-mono-num text-[var(--md-primary)] tracking-tight">
                  {vol.volumeDisplay}
                </p>
                <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                  {lang === 'id' ? vol.volumeSubId : vol.volumeSubEn}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] leading-relaxed">
                {lang === 'id' ? vol.breakdownId : vol.breakdownEn}
              </p>
            </div>

            <div className="pt-3.5 border-t border-[var(--md-outline-subtle)] flex items-center justify-between gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-[var(--md-on-surface)] min-w-0 truncate">
                <Users className="w-3.5 h-3.5 text-[var(--md-primary)] shrink-0" />
                <span className="truncate">{vol.referralsDisplay}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-[var(--md-primary)] shrink-0">
                <Wallet className="w-3.5 h-3.5 shrink-0" />
                <span>{vol.commissionDisplay}</span>
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
