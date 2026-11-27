import React, { useEffect } from 'react';
import { X, ArrowUpRight, Printer, MapPin, Mail, Phone, Calendar } from 'lucide-react';
import {
  CorporateExperience,
  EDUCATION_AND_CERTS,
  ExchangePartner,
  Lang,
  PROFILE_DATA,
} from '../data/portfolioData';
import { CorporateOfficialLogo, ExchangeOfficialLogo } from './ExchangeLogos';

export type ModalSelection =
  | { type: 'exchange'; item: ExchangePartner }
  | { type: 'corporate'; item: CorporateExperience }
  | { type: 'cv' }
  | null;

interface ExperienceDetailModalProps {
  selection: ModalSelection;
  lang: Lang;
  onClose: () => void;
}

export const ExperienceDetailModal: React.FC<ExperienceDetailModalProps> = ({
  selection,
  lang,
  onClose,
}) => {
  useEffect(() => {
    if (!selection) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selection, onClose]);

  if (!selection) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] p-6 sm:p-8 shadow-2xl md-transition"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--md-outline-subtle)]">
          {selection.type === 'exchange' && (
            <div className="flex items-center gap-4 min-w-0">
              <ExchangeOfficialLogo id={selection.item.id} className="w-14 h-14 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">
                  {selection.item.tier} · {selection.item.region}
                </p>
                <h3 className="text-2xl font-bold tracking-tight truncate">
                  {selection.item.listedAs}
                </h3>
              </div>
            </div>
          )}

          {selection.type === 'corporate' && (
            <div className="flex items-center gap-4 min-w-0">
              <CorporateOfficialLogo logoKey={selection.item.logoKey} className="w-14 h-14 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--md-on-surface-variant)] font-mono-num">
                  {selection.item.period} · {selection.item.location}
                </p>
                <h3 className="text-2xl font-bold tracking-tight truncate">
                  {selection.item.company}
                </h3>
              </div>
            </div>
          )}

          {selection.type === 'cv' && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-[var(--md-primary)]">
                {lang === 'id' ? 'Daftar Riwayat Hidup & Profil Lengkap' : 'Curriculum Vitae & Full Profile'}
              </p>
              <h3 className="text-2xl font-bold tracking-tight">
                {PROFILE_DATA.fullName}
              </h3>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup dialog' : 'Close dialog'}
            className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-[var(--md-on-surface)] shrink-0 cursor-pointer md-transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {selection.type === 'exchange' && (
          <div className="pt-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[var(--md-primary)] mb-1">
                {lang === 'id' ? 'Peran & Sorotan Event' : 'Role & Event Highlights'}
              </p>
              <p className="text-base font-semibold">
                {lang === 'id' ? selection.item.roleId : selection.item.roleEn}
              </p>
              <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)] mt-1">
                {lang === 'id' ? selection.item.eventBadgeId : selection.item.eventBadgeEn}
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-[var(--md-on-surface-variant)]">
              {lang === 'id' ? selection.item.summaryId : selection.item.summaryEn}
            </p>

            <div>
              <h4 className="text-sm font-semibold mb-3">
                {lang === 'id' ? 'Lingkup Aktivitas Utama' : 'Key Activities'}
              </h4>
              <ul className="space-y-2.5">
                {(lang === 'id' ? selection.item.highlightsId : selection.item.highlightsEn).map(
                  (point) => (
                    <li
                      key={point}
                      className="text-sm text-[var(--md-on-surface-variant)] flex items-start gap-3"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--md-primary)] shrink-0" />
                      <span>{point}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            {selection.item.url.startsWith('http') && (
              <div className="pt-2 flex justify-end">
                <a
                  href={selection.item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
                >
                  <span>{lang === 'id' ? `Kunjungi ${selection.item.name}` : `Visit ${selection.item.name}`}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        )}

        {selection.type === 'corporate' && (
          <div className="pt-6 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[var(--md-primary)] mb-1">
                {lang === 'id' ? 'Jabatan' : 'Position'}
              </p>
              <p className="text-base font-semibold">
                {lang === 'id' ? selection.item.roleId : selection.item.roleEn}
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-[var(--md-on-surface-variant)]">
              {lang === 'id' ? selection.item.summaryId : selection.item.summaryEn}
            </p>

            <div>
              <h4 className="text-sm font-semibold mb-3">
                {lang === 'id' ? 'Pencapaian & Tanggung Jawab' : 'Responsibilities & Milestones'}
              </h4>
              <ul className="space-y-2.5">
                {(lang === 'id' ? selection.item.highlightsId : selection.item.highlightsEn).map(
                  (point) => (
                    <li
                      key={point}
                      className="text-sm text-[var(--md-on-surface-variant)] flex items-start gap-3"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--md-primary)] shrink-0" />
                      <span>{point}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        )}

        {selection.type === 'cv' && (
          <div className="pt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-[22px] bg-[var(--md-surface-low)]">
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 mt-0.5 text-[var(--md-primary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--md-on-surface-variant)]">
                    {lang === 'id' ? 'Tempat / Tanggal Lahir' : 'Birth Date & Place'}
                  </p>
                  <p className="text-sm font-semibold">
                    {lang === 'id' ? PROFILE_DATA.birthPlaceDate : PROFILE_DATA.birthPlaceDateEn}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-[var(--md-primary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--md-on-surface-variant)]">Email</p>
                  <p className="text-sm font-semibold">{PROFILE_DATA.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-[var(--md-primary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--md-on-surface-variant)]">
                    {lang === 'id' ? 'Telepon / WhatsApp' : 'Phone / WhatsApp'}
                  </p>
                  <p className="text-sm font-semibold font-mono-num">
                    {PROFILE_DATA.phonePrimary} / {PROFILE_DATA.phoneSecondary}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[var(--md-primary)] shrink-0" />
                <div>
                  <p className="text-xs text-[var(--md-on-surface-variant)]">
                    {lang === 'id' ? 'Domisili' : 'Location'}
                  </p>
                  <p className="text-sm font-semibold">Karawaci, Tangerang, Banten 15112</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">
                {lang === 'id' ? 'Karakter & Etos Kerja' : 'Core Values & Work Ethic'}
              </h4>
              <p className="text-sm leading-relaxed text-[var(--md-on-surface-variant)]">
                {lang === 'id' ? PROFILE_DATA.valuesId : PROFILE_DATA.valuesEn}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold">
                {lang === 'id' ? 'Sertifikasi Profesional' : 'Professional Certifications'}
              </h4>
              <div className="divide-y divide-[var(--md-outline-subtle)]">
                {EDUCATION_AND_CERTS.certifications.map((cert) => (
                  <div key={cert.title} className="py-2.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium">{cert.title}</p>
                      <p className="text-xs text-[var(--md-on-surface-variant)]">{cert.issuer}</p>
                    </div>
                    <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)] shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[var(--md-on-surface-variant)]">
                {lang === 'id'
                  ? 'Siap dicetak atau disimpan sebagai PDF.'
                  : 'Ready to print or save as PDF.'}
              </p>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 md-transition"
              >
                <Printer className="w-4 h-4" />
                <span>{lang === 'id' ? 'Cetak / Simpan PDF' : 'Print / Save PDF'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
