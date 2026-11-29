import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CandlestickChart, Image as ImageIcon, Play, Video, X } from 'lucide-react';
import {
  FEATURED_VIDEOS,
  FeaturedVideoItem,
  Lang,
  OFFICIAL_POSTER_HIGHLIGHTS,
  OfficialPosterItem,
  PROFILE_DATA,
  SIGNAL_TRADING_SETUPS,
  SignalTradingSetupItem,
  TIKTOK_TRADING_VIDEOS,
} from '../data/portfolioData';
import { TelegramIcon, TikTokIcon, YouTubeIcon } from './BrandIcons';

interface FeaturedContentSectionProps {
  lang: Lang;
}

type MediaTab = 'posters' | 'videos';
type VideoPlatformFilter = 'all' | 'tiktok' | 'signal' | 'youtube';

export const FeaturedContentSection: React.FC<FeaturedContentSectionProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<MediaTab>('posters');
  const [platformFilter, setPlatformFilter] = useState<VideoPlatformFilter>('all');
  const [selectedVideo, setSelectedVideo] = useState<FeaturedVideoItem | null>(null);
  const [selectedPoster, setSelectedPoster] = useState<OfficialPosterItem | null>(null);
  const [selectedSignal, setSelectedSignal] = useState<SignalTradingSetupItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedVideo(null);
        setSelectedPoster(null);
        setSelectedSignal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showYouTube = platformFilter === 'all' || platformFilter === 'youtube';
  const showTikTok = platformFilter === 'all' || platformFilter === 'tiktok';
  const showSignals = platformFilter === 'all' || platformFilter === 'signal';

  return (
    <section id="konten" className="py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Cuplikan Konten & Poster Resmi' : 'Featured Content & Official Posters'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Galeri poster event resmi dan konten trading YouTube & TikTok @itsmefsw'
              : 'Official event posters and @itsmefsw trading content across YouTube & TikTok'}
          </h2>
        </div>

        {/* Material You Segmented Control */}
        <div
          className="inline-flex items-center p-1.5 rounded-[20px] bg-[var(--md-surface-container)] self-start lg:self-auto"
          role="tablist"
          aria-label={lang === 'id' ? 'Filter cuplikan media' : 'Filter media showcase'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'posters'}
            onClick={() => setActiveTab('posters')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[14px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              activeTab === 'posters'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>
              {lang === 'id'
                ? `Poster Event Resmi (${OFFICIAL_POSTER_HIGHLIGHTS.length})`
                : `Official Posters (${OFFICIAL_POSTER_HIGHLIGHTS.length})`}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'videos'}
            onClick={() => setActiveTab('videos')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[14px] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              activeTab === 'videos'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>
              {lang === 'id'
                ? `Trading, Signal & Video (${FEATURED_VIDEOS.length + TIKTOK_TRADING_VIDEOS.length + SIGNAL_TRADING_SETUPS.length})`
                : `Trading, Signals & Video (${FEATURED_VIDEOS.length + TIKTOK_TRADING_VIDEOS.length + SIGNAL_TRADING_SETUPS.length})`}
            </span>
          </button>
        </div>
      </div>

      {activeTab === 'posters' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OFFICIAL_POSTER_HIGHLIGHTS.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition group"
            >
              <button
                type="button"
                onClick={() => setSelectedPoster(poster)}
                className="relative aspect-video w-full overflow-hidden bg-[var(--md-surface-container)] cursor-pointer text-left"
                aria-label={lang === 'id' ? `Perbesar poster ${poster.titleId}` : `Enlarge poster ${poster.titleEn}`}
              >
                <img
                  src={poster.posterUrl}
                  alt={lang === 'id' ? poster.titleId : poster.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] md-transition"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />
                <span className="absolute bottom-3 left-4 text-xs font-mono-num font-semibold text-white">
                  {poster.highlight}
                </span>
              </button>

              <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                <div>
                  <p className="text-xs text-[var(--md-on-surface-variant)]">
                    <span className="font-semibold text-[var(--md-primary)]">{poster.partner}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-num">{poster.dateLabel}</span>
                  </p>
                  <h3 className="text-base font-bold tracking-tight mt-1 leading-snug">
                    {lang === 'id' ? poster.titleId : poster.titleEn}
                  </h3>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--md-outline-subtle)]">
                  <button
                    type="button"
                    onClick={() => setSelectedPoster(poster)}
                    className="text-xs font-semibold text-[var(--md-primary)] hover:underline cursor-pointer"
                  >
                    {lang === 'id' ? 'Lihat Poster Penuh' : 'View Full Poster'}
                  </button>
                  <a
                    href={poster.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]"
                  >
                    <span>{lang === 'id' ? 'Tautan Resmi' : 'Official Link'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Platform Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-[var(--md-surface-low)] p-4">
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[var(--md-surface-container)]">
              {(
                [
                  { id: 'all', idLabel: 'Semua Konten', enLabel: 'All Content' },
                  { id: 'tiktok', idLabel: `TikTok @itsmefsw (${TIKTOK_TRADING_VIDEOS.length})`, enLabel: `TikTok @itsmefsw (${TIKTOK_TRADING_VIDEOS.length})` },
                  { id: 'signal', idLabel: `Signal Trading (${SIGNAL_TRADING_SETUPS.length})`, enLabel: `Signal Trading (${SIGNAL_TRADING_SETUPS.length})` },
                  { id: 'youtube', idLabel: `YouTube (${FEATURED_VIDEOS.length})`, enLabel: `YouTube (${FEATURED_VIDEOS.length})` },
                ] as { id: VideoPlatformFilter; idLabel: string; enLabel: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPlatformFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                    platformFilter === opt.id
                      ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                      : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                  }`}
                >
                  {lang === 'id' ? opt.idLabel : opt.enLabel}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href="https://tiktok.com/@itsmefsw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] font-semibold md-transition"
              >
                <TikTokIcon className="w-4 h-4" />
                <span>@itsmefsw · 2.9K+ Followers</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com/@itsmefsw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] font-semibold hover:opacity-90 md-transition"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>YouTube @itsmefsw</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* TikTok Trading Content Grid */}
          {showTikTok && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <TikTokIcon className="w-5 h-5" />
                  <h3 className="text-lg font-bold tracking-tight">
                    {lang === 'id'
                      ? 'Konten Trading & Kripto TikTok (@itsmefsw)'
                      : 'TikTok Trading & Crypto Shorts (@itsmefsw)'}
                  </h3>
                </div>
                <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">
                  2.9K+ Followers · 7.1K+ Likes
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TIKTOK_TRADING_VIDEOS.map((tt, index) => (
                  <motion.a
                    key={tt.id}
                    href={tt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(index * 0.04, 0.16),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition group"
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-black">
                        <img
                          src={tt.thumbnailUrl}
                          alt={lang === 'id' ? tt.titleId : tt.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] md-transition"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                        <div className="absolute top-2.5 left-3">
                          <TikTokIcon className="w-6 h-6 shadow-md" />
                        </div>
                        <span className="absolute bottom-2.5 left-3 text-[11px] font-mono-num font-semibold text-white">
                          {tt.tag} · {tt.dateLabel}
                        </span>
                      </div>

                      <div className="p-4 space-y-1.5">
                        <p className="text-[11px] font-medium text-[var(--md-primary)] truncate">
                          {lang === 'id' ? tt.topicId : tt.topicEn}
                        </p>
                        <h4 className="text-sm font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition line-clamp-2">
                          {lang === 'id' ? tt.titleId : tt.titleEn}
                        </h4>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2 border-t border-[var(--md-outline-subtle)]/70 flex items-center justify-between text-xs font-semibold text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-primary)] md-transition">
                      <span>{lang === 'id' ? 'Tonton di TikTok' : 'Watch on TikTok'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          )}

          {/* Signal Trading & Technical Chart Setups Grid */}
          {showSignals && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-[var(--md-primary-container)] text-[var(--md-primary)] flex items-center justify-center">
                    <CandlestickChart className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {lang === 'id'
                      ? 'Signal Trading, Scalping & Chart Setup (TikTok @itsmefsw · @CHVerse_Trading)'
                      : 'Signal Trading, Scalping & Chart Setups (TikTok @itsmefsw · @CHVerse_Trading)'}
                  </h3>
                </div>
                <a
                  href="https://t.me/CHVerse_Trading"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--md-primary)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>@CHVerse_Trading</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SIGNAL_TRADING_SETUPS.map((sig, index) => (
                  <motion.div
                    key={sig.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(index * 0.04, 0.18),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition group"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedSignal(sig)}
                        className="relative aspect-video w-full overflow-hidden bg-black cursor-pointer text-left"
                        aria-label={lang === 'id' ? `Perbesar chart ${sig.titleId}` : `Enlarge chart ${sig.titleEn}`}
                      >
                        <img
                          src={sig.chartImageUrl}
                          alt={lang === 'id' ? sig.titleId : sig.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] md-transition"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                        <span className="absolute top-2.5 left-3 px-2.5 py-1 rounded-xl bg-black/65 backdrop-blur-xs text-[11px] font-mono-num font-semibold text-white">
                          {sig.pair} · {sig.direction}
                        </span>
                        <span className="absolute bottom-2.5 left-3 text-[11px] font-mono-num font-semibold text-white">
                          {sig.timeframe} · {sig.dateLabel}
                        </span>
                      </button>

                      <div className="p-5 space-y-2">
                        <h4 className="text-base font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition">
                          {lang === 'id' ? sig.titleId : sig.titleEn}
                        </h4>
                        <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] line-clamp-2 leading-relaxed">
                          {lang === 'id' ? sig.noteId : sig.noteEn}
                        </p>
                      </div>
                    </div>

                    <div className="mx-5 mb-5 pt-3 border-t border-[var(--md-outline-subtle)] flex items-center justify-between gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedSignal(sig)}
                        className="font-semibold text-[var(--md-primary)] hover:underline cursor-pointer"
                      >
                        {lang === 'id' ? 'Lihat Chart Penuh' : 'View Full Chart'}
                      </button>
                      <a
                        href={sig.telegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)] whitespace-nowrap shrink-0"
                      >
                        <TelegramIcon className="w-3.5 h-3.5" />
                        <span>{lang === 'id' ? 'Bukti Signal' : 'Signal Post'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* YouTube Trading & Market Analysis Grid */}
          {showYouTube && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <YouTubeIcon className="w-5 h-5" />
                  <h3 className="text-lg font-bold tracking-tight">
                    {lang === 'id'
                      ? 'Video Edukasi & Live Analisa Trading YouTube (@itsmefsw & CHVerse)'
                      : 'YouTube Trading Education & Live Analysis (@itsmefsw & CHVerse)'}
                  </h3>
                </div>
                <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)]">
                  7.34K+ Subscribers · 972 Videos
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {FEATURED_VIDEOS.map((vid, index) => (
                  <motion.button
                    key={vid.id}
                    type="button"
                    onClick={() => setSelectedVideo(vid)}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.3,
                      delay: Math.min(index * 0.04, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-left rounded-[24px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden cursor-pointer md-transition group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-black">
                        <img
                          src={vid.thumbnailUrl}
                          alt={lang === 'id' ? vid.titleId : vid.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] md-transition"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] flex items-center justify-center shadow-lg group-hover:scale-105 md-transition">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                        <span className="absolute bottom-3 left-4 text-xs font-mono-num font-semibold text-white">
                          {vid.durationOrTag}
                        </span>
                      </div>

                      <div className="p-5 space-y-1.5">
                        <p className="text-xs font-medium text-[var(--md-primary)] truncate">
                          {lang === 'id' ? vid.categoryId : vid.categoryEn}
                        </p>
                        <h4 className="text-base font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition line-clamp-2">
                          {lang === 'id' ? vid.titleId : vid.titleEn}
                        </h4>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Lightbox Modal for Official Event Poster */}
      {selectedPoster && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? selectedPoster.titleId : selectedPoster.titleEn}
          onClick={() => setSelectedPoster(null)}
        >
          <div
            className="w-full max-w-3xl rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={selectedPoster.posterUrl}
                alt={lang === 'id' ? selectedPoster.titleId : selectedPoster.titleEn}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--md-on-surface-variant)]">
                  <span className="font-semibold text-[var(--md-primary)]">{selectedPoster.partner}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-num">{selectedPoster.dateLabel}</span>
                </p>
                <h3 className="text-lg font-bold tracking-tight mt-0.5">
                  {lang === 'id' ? selectedPoster.titleId : selectedPoster.titleEn}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={selectedPoster.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'id' ? 'Buka Pengumuman' : 'Open Announcement'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedPoster(null)}
                  aria-label="Close modal"
                  className="w-10 h-10 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Embedded YouTube Video */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? selectedVideo.titleId : selectedVideo.titleEn}
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                title={lang === 'id' ? selectedVideo.titleId : selectedVideo.titleEn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[var(--md-primary)]">
                  {lang === 'id' ? selectedVideo.categoryId : selectedVideo.categoryEn}
                </p>
                <h3 className="text-lg font-bold tracking-tight mt-0.5">
                  {lang === 'id' ? selectedVideo.titleId : selectedVideo.titleEn}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`https://www.youtube.com/watch?v=${selectedVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'id' ? 'Tonton di YouTube' : 'Watch on YouTube'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE_DATA.personalLink3Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>Link3</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close modal"
                  className="w-10 h-10 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Signal Trading Chart */}
      {selectedSignal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? selectedSignal.titleId : selectedSignal.titleEn}
          onClick={() => setSelectedSignal(null)}
        >
          <div
            className="w-full max-w-3xl rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={selectedSignal.chartImageUrl}
                alt={lang === 'id' ? selectedSignal.titleId : selectedSignal.titleEn}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--md-on-surface-variant)]">
                  <span className="font-mono-num font-semibold text-[var(--md-primary)]">
                    {selectedSignal.pair} · {selectedSignal.direction}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-num">
                    {selectedSignal.timeframe} · {selectedSignal.dateLabel}
                  </span>
                </p>
                <h3 className="text-lg font-bold tracking-tight mt-0.5">
                  {lang === 'id' ? selectedSignal.titleId : selectedSignal.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] mt-1">
                  {lang === 'id' ? selectedSignal.noteId : selectedSignal.noteEn}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={selectedSignal.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'id' ? 'Buka Signal' : 'Open Signal'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={selectedSignal.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                  <span>TikTok @itsmefsw</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedSignal(null)}
                  aria-label="Close modal"
                  className="w-10 h-10 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
