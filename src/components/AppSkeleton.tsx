import React from 'react';
import { motion } from 'motion/react';

export const AppSkeleton: React.FC = () => {
  return (
    <motion.div
      key="app-skeleton"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      aria-busy="true"
      aria-label="Loading portfolio"
      className="no-print min-h-screen bg-[var(--md-surface)] md-ambient-canvas text-[var(--md-on-surface)]"
    >
      {/* Branded Top Bar Skeleton */}
      <div className="border-b border-[var(--md-outline-subtle)] bg-[var(--md-surface)]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/brand/itsmefsw_F_launcher_master.png"
              alt="Ferry Surya Windy"
              className="w-8 h-8 rounded-[10px] object-cover shadow-xs shrink-0 opacity-90"
            />
            <div className="h-4 w-36 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="h-3.5 w-14 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
            <div className="h-3.5 w-20 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
            <div className="h-3.5 w-16 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
            <div className="h-3.5 w-20 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
            <div className="h-3.5 w-14 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
          </div>

          <div className="h-9 w-28 rounded-2xl bg-[var(--md-primary-container)] md-skeleton-shimmer" />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-16 sm:pt-12">
        {/* Palette & Lang Bar Skeleton */}
        <div className="flex items-center justify-between gap-4 pb-8">
          <div className="h-8 w-64 rounded-2xl bg-[var(--md-surface-container)] md-skeleton-shimmer" />
          <div className="flex items-center gap-2">
            <div className="h-8 w-20 rounded-2xl bg-[var(--md-surface-container)] md-skeleton-shimmer" />
            <div className="h-9 w-9 rounded-2xl bg-[var(--md-surface-container)] md-skeleton-shimmer" />
          </div>
        </div>

        {/* Hero 7 / 5 Split Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[32px] bg-[var(--md-surface-low)]/90 md-glass-3d p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="h-4 w-72 max-w-full rounded-full bg-[var(--md-primary-container)] md-skeleton-shimmer" />
              <div className="space-y-2.5">
                <div className="h-11 w-80 max-w-full rounded-2xl bg-[var(--md-surface-container)] md-skeleton-shimmer" />
                <div className="h-4 w-full rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
                <div className="h-4 w-11/12 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
                <div className="h-4 w-3/4 rounded-full bg-[var(--md-surface-container)] md-skeleton-shimmer" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="h-20 rounded-[22px] bg-[var(--md-primary-container)]/70 md-skeleton-shimmer" />
                <div className="h-20 rounded-[22px] bg-[var(--md-secondary-container)]/80 md-skeleton-shimmer" />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--md-outline-subtle)]">
              <div className="flex items-center gap-3">
                <div className="h-11 w-44 rounded-2xl bg-[var(--md-primary-container)] md-skeleton-shimmer" />
                <div className="h-11 w-32 rounded-2xl bg-[var(--md-surface-container)] md-skeleton-shimmer" />
              </div>
              <div className="flex items-center gap-2">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <div
                    key={idx}
                    className="w-10 h-10 rounded-2xl bg-[var(--md-surface-container)] md-skeleton-shimmer"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[32px] bg-[var(--md-primary-container)]/65 md-glass-3d p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="min-h-[340px] sm:min-h-[420px] rounded-[24px] bg-[var(--md-surface-high)]/80 md-skeleton-shimmer flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 opacity-80">
                <img
                  src="/assets/brand/itsmefsw_F_launcher_master.png"
                  alt=""
                  className="w-14 h-14 rounded-2xl object-cover shadow-sm"
                />
                <span className="text-xs font-medium tracking-wide text-[var(--md-on-surface-variant)]">
                  Ferry Surya Windy · @itsmefsw
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-14 rounded-2xl bg-[var(--md-surface)]/75 md-skeleton-shimmer"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Below-the-fold Section Strip Preview Skeleton */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="h-32 rounded-[26px] bg-[var(--md-surface-low)] md-skeleton-shimmer"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
