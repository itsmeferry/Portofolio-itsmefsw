import React, { useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  Printer,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Download,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import {
  CORPORATE_EXPERIENCE,
  CorporateExperience,
  EDUCATION_AND_CERTS,
  EXCHANGE_PARTNERS,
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
      className="print-modal-backdrop fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="print-modal-card w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] p-6 sm:p-8 shadow-2xl md-transition"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="print-avoid-break flex items-start justify-between gap-4 pb-5 print:pb-3 border-b border-[var(--md-outline-subtle)] print:border-slate-300">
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
            <div className="flex items-center gap-3.5 min-w-0">
              <img
                src="/assets/brand/itsmefsw_F_launcher_master.png"
                alt="Ferry Surya Windy Monogram F"
                className="w-12 h-12 print:w-11 print:h-11 rounded-[14px] object-cover shadow-xs print:shadow-none shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--md-primary)]">
                  {lang === 'id' ? 'Daftar Riwayat Hidup & Profil Lengkap' : 'Curriculum Vitae & Full Profile'}
                </p>
                <h3 className="text-2xl font-bold tracking-tight">
                  {PROFILE_DATA.fullName}
                </h3>
                <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
                  Cryptocurrency Trader · Content Creator (@itsmefsw) · App Builder
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup dialog' : 'Close dialog'}
            className="no-print w-11 h-11 rounded-2xl flex items-center justify-center bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-[var(--md-on-surface)] shrink-0 cursor-pointer md-transition"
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
          <div className="pt-6 print:pt-4 space-y-6 print:space-y-4">
            <div className="print-avoid-break grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-4 print:gap-3 p-5 print:p-3.5 rounded-[22px] print:rounded-xl bg-[var(--md-surface-low)] print:bg-slate-50 print:border print:border-slate-200">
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
                    {PROFILE_DATA.phonePrimary}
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

            <div className="print-avoid-break space-y-2 print:space-y-1">
              <h4 className="print-heading text-sm font-semibold">
                {lang === 'id' ? 'Ringkasan Profesional & Etos Kerja' : 'Professional Summary & Work Ethic'}
              </h4>
              <p className="text-sm leading-relaxed text-[var(--md-on-surface-variant)]">
                {lang === 'id' ? PROFILE_DATA.valuesId : PROFILE_DATA.valuesEn}
              </p>
            </div>

            {/* Key Career & Exchange Track Record */}
            <div className="space-y-2.5 print:space-y-1.5">
              <h4 className="print-heading text-sm font-semibold flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[var(--md-primary)]" />
                <span>
                  {lang === 'id'
                    ? `Riwayat Pengalaman Kerja (${CORPORATE_EXPERIENCE.length}) & ${EXCHANGE_PARTNERS.length} Mitra Exchange`
                    : `Work Experience (${CORPORATE_EXPERIENCE.length}) & ${EXCHANGE_PARTNERS.length} Exchange Partners`}
                </span>
              </h4>
              <div className="divide-y divide-[var(--md-outline-subtle)]">
                {CORPORATE_EXPERIENCE.map((job) => (
                  <div key={job.id} className="print-avoid-break py-2.5 print:py-1.5 flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {lang === 'id' ? job.roleId : job.roleEn}
                      </p>
                      <p className="text-xs text-[var(--md-on-surface-variant)]">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)] shrink-0">
                      {job.period}
                    </span>
                  </div>
                ))}
              </div>
              <p className="print-avoid-break text-xs text-[var(--md-on-surface-variant)] pt-1">
                <strong className="text-[var(--md-on-surface)]">
                  {lang === 'id' ? 'Mitra Exchange Resmi: ' : 'Official Exchange Partners: '}
                </strong>
                {EXCHANGE_PARTNERS.map((ex) => ex.listedAs).join(' · ')}
              </p>
            </div>

            {/* Education & Certifications */}
            <div className="print-avoid-break grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-6 print:gap-5">
              <div className="space-y-2 print:space-y-1.5">
                <h4 className="print-heading text-sm font-semibold flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-[var(--md-primary)]" />
                  <span>{lang === 'id' ? 'Pendidikan Formal' : 'Formal Education'}</span>
                </h4>
                <div className="divide-y divide-[var(--md-outline-subtle)]">
                  {EDUCATION_AND_CERTS.formal.slice(0, 2).map((edu) => (
                    <div key={edu.school} className="print-avoid-break py-2 print:py-1.5">
                      <p className="text-sm font-medium">{edu.school}</p>
                      <p className="text-xs text-[var(--md-on-surface-variant)]">
                        {edu.note} · <span className="font-mono-num">{edu.period}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 print:space-y-1.5">
                <h4 className="print-heading text-sm font-semibold">
                  {lang === 'id' ? 'Sertifikasi Profesional' : 'Professional Certifications'}
                </h4>
                <div className="divide-y divide-[var(--md-outline-subtle)]">
                  {EDUCATION_AND_CERTS.certifications.map((cert) => (
                    <div key={cert.title} className="print-avoid-break py-2 print:py-1.5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium leading-snug">{cert.title}</p>
                        <p className="text-[11px] text-[var(--md-on-surface-variant)]">{cert.issuer}</p>
                      </div>
                      <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)] shrink-0">
                        {cert.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Print-Only PDF Footer Metadata */}
            <div className="hidden print:flex items-center justify-between pt-3 mt-2 border-t border-slate-300 text-[9.5pt] text-slate-500">
              <span>{PROFILE_DATA.fullName} · @itsmefsw</span>
              <span>link3.to/itsmeferry · link3.to/chverse · {PROFILE_DATA.email}</span>
            </div>

            {/* Original Uploaded PDF Downloads + Print Action */}
            <div className="no-print pt-4 border-t border-[var(--md-outline-subtle)] space-y-3">
              <p className="text-xs font-semibold text-[var(--md-on-surface-variant)]">
                {lang === 'id' ? 'Dokumen CV Resmi (PDF) & Cetak' : 'Official PDF CV Documents & Print'}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={PROFILE_DATA.cvCryptoPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="CV_Ferry_Surya_Windy_Web3.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs font-semibold whitespace-nowrap shrink-0 md-transition"
                  >
                    <Download className="w-3.5 h-3.5 text-[var(--md-primary)]" />
                    <span>{lang === 'id' ? 'CV Web3 & Crypto (PDF)' : 'Web3 & Crypto CV (PDF)'}</span>
                  </a>
                  <a
                    href={PROFILE_DATA.cvFormalPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Daftar_Riwayat_Hidup_Ferry_Surya_Windy.pdf"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs font-semibold whitespace-nowrap shrink-0 md-transition"
                  >
                    <Download className="w-3.5 h-3.5 text-[var(--md-primary)]" />
                    <span>{lang === 'id' ? 'Daftar Riwayat Hidup (PDF)' : 'Formal CV / IT (PDF)'}</span>
                  </a>
                </div>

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
          </div>
        )}
      </div>
    </div>
  );
};

