import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Blocks,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import {
  EDUCATION_AND_CERTS,
  FEATURED_APP_BUILDS,
  Lang,
  PROFILE_DATA,
  SKILL_EXPERIENCE_MAP,
} from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';

interface SkillsEducationSectionProps {
  lang: Lang;
  activeSkill: string | null;
  pinnedSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
  onTogglePinSkill: (skill: string) => void;
}

export const SkillsEducationSection: React.FC<SkillsEducationSectionProps> = ({
  lang,
  activeSkill,
  pinnedSkill,
  onHoverSkill,
  onTogglePinSkill,
}) => {
  const [bouncingSkill, setBouncingSkill] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollApps = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.min(480, el.clientWidth * 0.85);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleSkillClick = (skill: string) => {
    setBouncingSkill(skill);
    onTogglePinSkill(skill);
    window.setTimeout(() => {
      setBouncingSkill((current) => (current === skill ? null : current));
    }, 420);
  };

  const renderSkillPill = (skill: string, accent: 'primary' | 'secondary' | 'tertiary') => {
    const isActive = activeSkill === skill;
    const isPinned = pinnedSkill === skill;
    const isBouncing = bouncingSkill === skill;

    const activeClasses =
      accent === 'primary'
        ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)] border-transparent shadow-xs'
        : accent === 'secondary'
          ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] border-transparent shadow-xs'
          : 'bg-[var(--md-tertiary)] text-white border-transparent shadow-xs';

    const iconColor =
      isPinned || isActive
        ? 'text-current'
        : accent === 'primary' || accent === 'secondary'
          ? 'text-[var(--md-primary)]'
          : 'text-[var(--md-tertiary)]';

    return (
      <motion.button
        key={skill}
        type="button"
        onClick={() => handleSkillClick(skill)}
        onMouseEnter={() => onHoverSkill(skill)}
        onMouseLeave={() => onHoverSkill(null)}
        onFocus={() => onHoverSkill(skill)}
        onBlur={() => onHoverSkill(null)}
        aria-pressed={isPinned}
        animate={
          isBouncing
            ? { scale: [1, 0.91, 1.07, 0.98, 1] }
            : { scale: isActive ? 1.02 : 1 }
        }
        transition={{
          duration: isBouncing ? 0.38 : 0.16,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium text-left cursor-pointer border md-transition ${
          isPinned || isActive
            ? activeClasses
            : 'bg-[var(--md-surface)] text-[var(--md-on-surface)] border-[var(--md-outline-subtle)] hover:bg-[var(--md-surface-container)]'
        }`}
      >
        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${iconColor}`} />
        <span>{skill}</span>
      </motion.button>
    );
  };

  const matchedCount = activeSkill ? (SKILL_EXPERIENCE_MAP[activeSkill]?.length ?? 0) : 0;

  return (
    <section id="keahlian" className="py-14 sm:py-18">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Kompetensi, App Builder & Fondasi IT' : 'Competencies, App Builder & IT Foundation'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Trading, Content Creation, Pengembangan Aplikasi & Basic IT'
              : 'Trading, Content Creation, App Engineering & IT Foundations'}
          </h2>
          <p className="text-sm text-[var(--md-on-surface-variant)] mt-2.5">
            {lang === 'id'
              ? 'Arahkan kursor atau klik skill pill di bawah untuk menyorot pengalaman kerja & exchange yang relevan.'
              : 'Hover or click any skill pill below to highlight related work and exchange experience.'}
          </p>
        </div>

        {activeSkill && (
          <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs font-semibold self-start md:self-auto">
            <span>
              {lang === 'id'
                ? `${matchedCount} pengalaman terkait disorot`
                : `${matchedCount} related items highlighted`}
            </span>
            <a
              href="#pengalaman"
              className="inline-flex items-center gap-1 underline underline-offset-2 whitespace-nowrap"
            >
              <span>{lang === 'id' ? 'Lihat' : 'View'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {pinnedSkill && (
              <button
                type="button"
                onClick={() => onTogglePinSkill(pinnedSkill)}
                aria-label={lang === 'id' ? 'Hapus sorotan' : 'Clear highlight'}
                className="p-0.5 rounded-full hover:bg-black/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Interactive Skill Pills 3-Category Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-stretch">
        <div className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-7 flex flex-col">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-1">
            {lang === 'id' ? '01. Fokus Utama & Kreator' : '01. Core Trading & Creator'}
          </p>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-5">
            {lang === 'id' ? 'Trading, Blockchain & Content Creation' : 'Trading, Blockchain & Content Creation'}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {EDUCATION_AND_CERTS.skillsCryptoCreator.map((skill) =>
              renderSkillPill(skill, 'primary')
            )}
          </div>
        </div>

        <div className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-7 flex flex-col">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-1">
            {lang === 'id' ? '02. Pengembangan Aplikasi' : '02. Mobile & Web3 Engineering'}
          </p>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-5">
            {lang === 'id'
              ? 'Android, Apple (iOS) & Web3 App Build'
              : 'Android, Apple (iOS) & Web3 App Build'}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {EDUCATION_AND_CERTS.skillsAppBuilder.map((skill) =>
              renderSkillPill(skill, 'secondary')
            )}
          </div>
        </div>

        <div className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-7 flex flex-col">
          <p className="text-xs font-semibold text-[var(--md-tertiary)] mb-1">
            {lang === 'id' ? '03. Fondasi IT & Infrastruktur' : '03. IT Foundation & Systems'}
          </p>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-5">
            {lang === 'id'
              ? 'Basic IT, Jaringan, Hardware & Grafis'
              : 'Basic IT, Networking, Hardware & Design'}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {EDUCATION_AND_CERTS.skillsBasicIT.map((skill) =>
              renderSkillPill(skill, 'tertiary')
            )}
          </div>
        </div>
      </div>

      {/* Android & Apple App Building Capability Overview + All Built App Repositories */}
      <div className="space-y-6 mb-10">
        <div className="rounded-[28px] bg-[var(--md-surface-low)] p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--md-primary)]">
                  {lang === 'id'
                    ? `Android, Apple & Web3 App Builder · ${FEATURED_APP_BUILDS.length} Aplikasi Produksi`
                    : `Android, Apple & Web3 App Builder · ${FEATURED_APP_BUILDS.length} Production Builds`}
                </p>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                  {lang === 'id' ? 'Portofolio Pengembangan Aplikasi Web3, AI & Non-Web3' : 'Web3, AI & Non-Web3 Application Engineering'}
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[var(--md-on-surface-variant)]">
              {lang === 'id'
                ? 'Merancang dan membangun aplikasi mobile serta web modern untuk ekosistem Android (Kotlin/Jetpack Compose), Apple (iOS/macOS), Web PWA, backend Ktor/Supabase, AI multi-agen, hingga keamanan aplikasi Web3.'
                : 'Designing and shipping modern mobile and web applications across Android (Kotlin/Jetpack Compose), Apple (iOS/macOS), Web PWAs, Ktor/Supabase backends, multi-agent AI, and walletless-first Web3 products.'}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-[var(--md-on-surface-variant)]">
              <span className="inline-flex items-center gap-2">
                <Blocks className="w-4 h-4 text-[var(--md-primary)] shrink-0" />
                <span>
                  <strong className="text-[var(--md-on-surface)]">Web3 & AI:</strong>{' '}
                  {lang === 'id' ? 'Airdrop Risk Engine & 10-Agent Studio' : 'Airdrop Risk Engine & 10-Agent Studio'}
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[var(--md-primary)] shrink-0" />
                <span>
                  <strong className="text-[var(--md-on-surface)]">Android, Apple & Web:</strong>{' '}
                  {lang === 'id' ? 'Kotlin Compose, React/TS, Firebase & PostgreSQL' : 'Kotlin Compose, React/TS, Firebase & PostgreSQL'}
                </span>
              </span>
            </div>
          </div>

          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[var(--md-surface)] hover:bg-[var(--md-surface-container)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 md-transition self-start lg:self-center"
          >
            <span className="inline-flex items-center gap-2.5">
              <GitHubIcon className="w-5 h-5" />
              <span>{lang === 'id' ? 'GitHub @itsmeferry' : 'GitHub @itsmeferry'}</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Horizontal Scrollable App Builds Carousel with Unified Material You Color Styling */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">
              {lang === 'id'
                ? `Geser ke samping untuk melihat seluruh ${FEATURED_APP_BUILDS.length} aplikasi`
                : `Swipe horizontally to browse all ${FEATURED_APP_BUILDS.length} production applications`}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollApps('prev')}
                aria-label={lang === 'id' ? 'Geser ke kiri' : 'Scroll left'}
                className="w-9 h-9 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] hover:bg-[var(--md-primary)] hover:text-[var(--md-on-primary)] flex items-center justify-center cursor-pointer md-transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollApps('next')}
                aria-label={lang === 'id' ? 'Geser ke kanan' : 'Scroll right'}
                className="w-9 h-9 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] hover:bg-[var(--md-primary)] hover:text-[var(--md-on-primary)] flex items-center justify-center cursor-pointer md-transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3"
          >
            {FEATURED_APP_BUILDS.map((app) => (
              <div
                key={app.id}
                className="w-[86vw] sm:w-[440px] lg:w-[480px] shrink-0 snap-start rounded-[28px] p-7 sm:p-8 flex flex-col justify-between gap-6 bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[var(--md-surface)] flex items-center justify-center shrink-0">
                        <GitHubIcon className="w-7 h-7" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono-num opacity-85">
                          {lang === 'id' ? app.categoryId : app.categoryEn} · {app.version}
                        </p>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight truncate">
                          {app.name}
                        </h3>
                      </div>
                    </div>

                    <a
                      href={app.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
                    >
                      <span>{lang === 'id' ? 'Lihat di GitHub' : 'View on GitHub'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-sm font-semibold">
                    {lang === 'id' ? app.taglineId : app.taglineEn}
                  </p>
                  <p className="text-sm leading-relaxed opacity-90">
                    {lang === 'id' ? app.descriptionId : app.descriptionEn}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-current/15 text-xs sm:text-sm opacity-95">
                    {(lang === 'id' ? app.highlightsId : app.highlightsEn).map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-current/15 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num opacity-85">
                  <span>{app.techStack.join(' · ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Education, Certifications & Organizations 3-Column Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-[24px] bg-[var(--md-surface-low)] p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5 text-[var(--md-primary)]">
            <Award className="w-5 h-5" />
            <h3 className="text-lg font-bold tracking-tight text-[var(--md-on-surface)]">
              {lang === 'id' ? 'Sertifikasi Non-Formal' : 'Certifications'}
            </h3>
          </div>
          <div className="divide-y divide-[var(--md-outline-subtle)]">
            {EDUCATION_AND_CERTS.certifications.map((item) => (
              <div key={item.title} className="py-3 first:pt-0 last:pb-0">
                <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">{item.year}</p>
                <p className="text-sm font-semibold mt-0.5">{item.title}</p>
                <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">{item.issuer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-[var(--md-surface-low)] p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5 text-[var(--md-primary)]">
            <BookOpen className="w-5 h-5" />
            <h3 className="text-lg font-bold tracking-tight text-[var(--md-on-surface)]">
              {lang === 'id' ? 'Pendidikan Formal' : 'Formal Education'}
            </h3>
          </div>
          <div className="divide-y divide-[var(--md-outline-subtle)]">
            {EDUCATION_AND_CERTS.formal.map((edu) => (
              <div key={edu.school} className="py-3 first:pt-0 last:pb-0">
                <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">{edu.period}</p>
                <p className="text-sm font-semibold mt-0.5">{edu.school}</p>
                <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">{edu.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-[var(--md-surface-low)] p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5 text-[var(--md-primary)]">
            <Users className="w-5 h-5" />
            <h3 className="text-lg font-bold tracking-tight text-[var(--md-on-surface)]">
              {lang === 'id' ? 'Pengalaman Organisasi' : 'Organizational Leadership'}
            </h3>
          </div>
          <div className="divide-y divide-[var(--md-outline-subtle)]">
            {EDUCATION_AND_CERTS.organizations.map((org) => (
              <div key={org.role} className="py-3 first:pt-0 last:pb-0">
                <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">{org.period}</p>
                <p className="text-sm font-semibold mt-0.5">{org.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
