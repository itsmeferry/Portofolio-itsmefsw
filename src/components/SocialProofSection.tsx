import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { Lang, PARTNER_ENDORSEMENTS } from '../data/portfolioData';
import { ExchangeOfficialLogo } from './ExchangeLogos';

interface SocialProofSectionProps {
  lang: Lang;
  onSelectCollaborationTopic?: (topic: string) => void;
}

export const SocialProofSection: React.FC<SocialProofSectionProps> = ({
  lang,
  onSelectCollaborationTopic,
}) => {
  const handleBookCollaboration = () => {
    if (onSelectCollaborationTopic) {
      onSelectCollaborationTopic('AMA Hosting & Community Building');
    }
    const el = document.getElementById('kontak');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="testimoni" className="py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Validasi Mitra & Kolaborasi' : 'Partner Highlights & Track Record Proof'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Dipercaya exchange global dan lokal untuk edukasi & ekspansi komunitas'
              : 'Trusted by global and licensed Indonesian exchanges for education & growth'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <a
            href="https://t.me/CHVerse"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 md-transition"
          >
            <span>{lang === 'id' ? 'Untuk Trader: Gabung CHVerse' : 'For Traders: Join CHVerse'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={handleBookCollaboration}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 md-transition"
          >
            <span>{lang === 'id' ? 'Untuk Exchange & Brand: Kolaborasi' : 'For Exchanges & Brands: Partner Up'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PARTNER_ENDORSEMENTS.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.32,
              delay: Math.min(index * 0.05, 0.2),
              ease: [0.16, 1, 0.3, 1],
            }}
            className="rounded-[26px] bg-[var(--md-surface-low)] p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <ExchangeOfficialLogo id={item.logoId} className="w-11 h-11 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold tracking-tight truncate">{item.organization}</h3>
                    <p className="text-xs font-medium text-[var(--md-primary)] truncate">
                      {lang === 'id' ? item.contextId : item.contextEn}
                    </p>
                  </div>
                </div>
                <Quote className="w-5 h-5 text-[var(--md-primary)] opacity-45 shrink-0" />
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--md-on-surface-variant)]">
                “{lang === 'id' ? item.quoteId : item.quoteEn}”
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--md-outline-subtle)] flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[var(--md-on-surface-variant)] truncate">
                {item.attribution}
              </span>
              <a
                href={item.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--md-primary)] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{lang === 'id' ? 'Bukti Arsip' : 'Verify Record'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
