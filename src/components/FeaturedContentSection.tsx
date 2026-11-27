import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Image as ImageIcon, Play, Video, X } from 'lucide-react';
import {
  FEATURED_VIDEOS,
  FeaturedVideoItem,
  Lang,
  OFFICIAL_POSTER_HIGHLIGHTS,
  OfficialPosterItem,
  PROFILE_DATA,
} from '../data/portfolioData';

interface FeaturedContentSectionProps {
  lang: Lang;
}

type MediaTab = 'posters' | 'videos';

export const FeaturedContentSection: React.FC<FeaturedContentSectionProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<MediaTab>('posters');
  const [selectedVideo, setSelectedVideo] = useState<FeaturedVideoItem | null>(null);
  const [selectedPoster, setSelectedPoster] = useState<OfficialPosterItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedVideo(null);
        setSelectedPoster(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="konten" className="py-14 sm:py-18">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Cuplikan Konten & Poster Resmi' : 'Featured Content & Official Posters'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Galeri poster event LinkedIn/Link3 dan video unggulan YouTube @itsmefsw'
              : 'Official LinkedIn/Link3 event posters and featured YouTube @itsmefsw videos'}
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
            <span>{lang === 'id' ? 'Poster Event Resmi (9)' : 'Official Event Posters (9)'}</span>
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
            <span>{lang === 'id' ? 'Video YouTube @itsmefsw' : 'YouTube @itsmefsw Videos'}</span>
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
                className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--md-surface-container)] cursor-pointer text-left"
                aria-label={lang === 'id' ? `Perbesar poster ${poster.titleId}` : `Enlarge poster ${poster.titleEn}`}
              >
                <img
                  src={poster.posterUrl}
                  alt={lang === 'id' ? poster.titleId : poster.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] md-transition"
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
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-left rounded-[26px] bg-[var(--md-surface-low)] hover:bg-[var(--md-surface-container)] overflow-hidden cursor-pointer md-transition group"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={vid.thumbnailUrl}
                    alt={lang === 'id' ? vid.titleId : vid.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] md-transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] flex items-center justify-center shadow-lg group-hover:scale-105 md-transition">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 left-4 text-xs font-mono-num font-semibold text-white">
                    {vid.durationOrTag}
                  </span>
                </div>

                <div className="p-6 space-y-1.5">
                  <p className="text-xs font-medium text-[var(--md-primary)]">
                    {lang === 'id' ? vid.categoryId : vid.categoryEn}
                  </p>
                  <h3 className="text-lg font-bold tracking-tight group-hover:text-[var(--md-primary)] md-transition">
                    {lang === 'id' ? vid.titleId : vid.titleEn}
                  </h3>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="rounded-[24px] bg-[var(--md-surface-low)] px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-[var(--md-on-surface-variant)]">
              {lang === 'id'
                ? 'Menampilkan cuplikan pilihan dari 972 video di kanal YouTube resmi @itsmefsw (7.34K+ subscribers).'
                : 'Featuring selected highlights from 972 published videos on the official @itsmefsw YouTube channel (7.34K+ subscribers).'}
            </p>
            <a
              href="https://youtube.com/@itsmefsw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
            >
              <span>{lang === 'id' ? 'Kunjungi YouTube @itsmefsw' : 'Visit YouTube @itsmefsw'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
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
    </section>
  );
};
