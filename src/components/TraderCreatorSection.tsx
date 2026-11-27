import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowUpRight,
  BarChart3,
  CandlestickChart,
  Coins,
  Send,
  TrendingUp,
  Video,
} from 'lucide-react';
import {
  AUDIENCE_REACH_METRICS,
  CHVERSE_CHANNELS,
  GROWTH_CHART_DATA,
  KOL_SERVICES,
  Lang,
  PROFILE_DATA,
  TOKEN_PROJECTS,
  TRADING_CASE_STUDIES,
} from '../data/portfolioData';

interface TraderCreatorSectionProps {
  lang: Lang;
  onSelectCollaborationTopic?: (topic: string) => void;
}

type ChartMetricMode = 'reach' | 'community';

export const TraderCreatorSection: React.FC<TraderCreatorSectionProps> = ({
  lang,
  onSelectCollaborationTopic,
}) => {
  const [activeTrack, setActiveTrack] = useState<'trader' | 'creator'>('trader');
  const [selectedTokenId, setSelectedTokenId] = useState<string>(TOKEN_PROJECTS[0].id);
  const [chartMode, setChartMode] = useState<ChartMetricMode>('reach');

  const activeToken = TOKEN_PROJECTS.find((t) => t.id === selectedTokenId) ?? TOKEN_PROJECTS[0];

  const handleServiceClick = (topicValue: string) => {
    if (onSelectCollaborationTopic) {
      onSelectCollaborationTopic(topicValue);
    }
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="fokus" className="py-14 sm:py-18">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Fokus Utama & Spesialisasi' : 'Core Focus & Specialization'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Dua pilar karier: Eksekusi Pasar Kripto & Produksi Konten Edukatif'
              : 'Two core pillars: Crypto Market Execution & Educational Media Production'}
          </h2>
        </div>

        {/* Material You Segmented Button Bar */}
        <div
          className="inline-flex items-center p-1.5 rounded-[20px] bg-[var(--md-surface-container)] self-start md:self-auto"
          role="tablist"
          aria-label={lang === 'id' ? 'Pilih fokus utama' : 'Select primary focus'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === 'trader'}
            onClick={() => setActiveTrack('trader')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              activeTrack === 'trader'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            <CandlestickChart className="w-4 h-4" />
            <span>01. Crypto Trader</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTrack === 'creator'}
            onClick={() => setActiveTrack('creator')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
              activeTrack === 'creator'
                ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>02. Content Creator</span>
          </button>
        </div>
      </div>

      {/* Main Expressive Tonal Panel */}
      {activeTrack === 'trader' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-[28px] bg-[var(--md-surface-low)] p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">
                  {lang === 'id'
                    ? 'Fokus Pertama · Professional Trader Cryptocurrency'
                    : 'Primary Focus · Professional Cryptocurrency Trader'}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {lang === 'id'
                    ? 'Analisis Pasar Multi-Exchange, Derivatif & Riset Tokenomics'
                    : 'Multi-Exchange Market Execution, Derivatives & Tokenomics Research'}
                </h3>
                <p className="text-[15px] leading-relaxed text-[var(--md-on-surface-variant)] max-w-2xl">
                  {lang === 'id'
                    ? 'Berpengalaman aktif mengeksekusi perdagangan spot dan derivatif di 13 exchange global dan lokal (Binance, OKX, Bybit, Bitget, LBank, PINTU, Tokocrypto, Bittime, Reku, Tokenomy, Zipmex, Boboo, Crex24), sekaligus memimpin analisis pasar dan edukasi trading di CHVerse Trading.'
                    : 'Actively executing spot and derivatives strategies across 13 global and Indonesian exchanges (Binance, OKX, Bybit, Bitget, LBank, PINTU, Tokocrypto, Bittime, Reku, Tokenomy, Zipmex, Boboo, Crex24), while leading market analysis and trading education in CHVerse Trading.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--md-outline-subtle)]">
                <div>
                  <p className="text-2xl font-bold font-mono-num text-[var(--md-primary)]">13 Exchange</p>
                  <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                    {lang === 'id' ? 'Mitra & likuiditas aktif' : 'Active exchange partners'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono-num text-[var(--md-primary)]">30+ Partner</p>
                  <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                    {lang === 'id' ? 'Kolaborasi proyek Web3' : 'Web3 project collaborations'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono-num text-[var(--md-primary)]">+35% ROI</p>
                  <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                    {lang === 'id' ? 'Live trading Tokenomy (3 hari)' : 'Tokenomy live trading (3 days)'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Token & Coin Partner Inspector */}
            <div className="lg:col-span-5 rounded-[28px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <p className="text-xs font-semibold opacity-80">
                    {lang === 'id' ? 'Portofolio Mitra Token & Koin' : 'Token & Coin Project Partners'}
                  </p>
                  <Coins className="w-5 h-5 opacity-80" />
                </div>

                <div className="grid grid-cols-2 gap-2.5 mb-6">
                  {TOKEN_PROJECTS.map((token) => {
                    const selected = token.id === activeToken.id;
                    return (
                      <button
                        key={token.id}
                        type="button"
                        onClick={() => setSelectedTokenId(token.id)}
                        className={`text-left px-3.5 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap truncate cursor-pointer md-transition ${
                          selected
                            ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                            : 'bg-[var(--md-surface)]/65 text-[var(--md-on-surface)] hover:bg-[var(--md-surface)]'
                        }`}
                      >
                        {token.name}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-current/15 space-y-2">
                  <p className="text-xs font-mono-num opacity-80">
                    {activeToken.ticker} · {lang === 'id' ? activeToken.categoryId : activeToken.categoryEn}
                  </p>
                  <h4 className="text-xl font-bold">{activeToken.name}</h4>
                  <p className="text-sm leading-relaxed opacity-90">
                    {lang === 'id' ? activeToken.descriptionId : activeToken.descriptionEn}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trading Playbook & Case Studies (Recommendation #3) + Recharts Growth Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Recharts Growth Trajectory Card */}
            <div className="lg:col-span-6 rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[var(--md-primary)] flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'id' ? 'Pertumbuhan Jangkauan & Komunitas' : 'Reach & Community Trajectory'}
                    </span>
                  </p>
                  <h3 className="text-xl font-bold tracking-tight mt-1">
                    {chartMode === 'reach'
                      ? lang === 'id'
                        ? 'Jangkauan Konten Bulanan (2019–2026)'
                        : 'Monthly Content Reach (2019–2026)'
                      : lang === 'id'
                        ? 'Pertumbuhan Anggota Komunitas & Event'
                        : 'Community Member & Event Growth'}
                  </h3>
                </div>

                <div className="inline-flex items-center p-1 rounded-2xl bg-[var(--md-surface-container)] self-start sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => setChartMode('reach')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                      chartMode === 'reach'
                        ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                        : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                    }`}
                  >
                    {lang === 'id' ? 'Jangkauan' : 'Monthly Reach'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartMode('community')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                      chartMode === 'community'
                        ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                        : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                    }`}
                  >
                    {lang === 'id' ? 'Komunitas' : 'Community'}
                  </button>
                </div>
              </div>

              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={GROWTH_CHART_DATA} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
                    <defs>
                      <linearGradient id="mdPrimaryArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--md-primary)" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="var(--md-primary)" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--md-outline-subtle)" vertical={false} />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: 'var(--md-on-surface-variant)', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: 'var(--md-on-surface-variant)', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(val: number) => `${Math.round(val / 1000)}K`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--md-surface)',
                        borderColor: 'var(--md-outline)',
                        borderRadius: '16px',
                        color: 'var(--md-on-surface)',
                        fontSize: '12px',
                      }}
                      formatter={(value) => [
                        Number(value ?? 0).toLocaleString('en-US'),
                        chartMode === 'reach'
                          ? lang === 'id'
                            ? 'Estimasi Jangkauan / Bln'
                            : 'Est. Monthly Reach'
                          : lang === 'id'
                            ? 'Anggota Komunitas Lintas Kanal'
                            : 'Cross-Channel Members',
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey={chartMode === 'reach' ? 'monthlyReach' : 'communityMembers'}
                      stroke="var(--md-primary)"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#mdPrimaryArea)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--md-outline-subtle)] text-xs text-[var(--md-on-surface-variant)]">
                <span>
                  {lang === 'id'
                    ? 'Meliputi @itsmefsw (7.34K+ YT), CHVerse Telegram & 85+ event/sesi'
                    : 'Spanning @itsmefsw (7.34K+ YT), CHVerse Telegram & 85+ total events'}
                </span>
                <span className="font-mono-num font-semibold text-[var(--md-primary)]">
                  +1,650% Multi-Year Growth
                </span>
              </div>
            </div>

            {/* Verified Trading Case Studies & Playbook */}
            <div className="lg:col-span-6 rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-[var(--md-primary)] flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{lang === 'id' ? 'Playbook & Studi Kasus Trading' : 'Trading Playbook & Case Studies'}</span>
                </p>
                <h3 className="text-xl font-bold tracking-tight mt-1">
                  {lang === 'id'
                    ? 'Rekam Jejak Eksekusi & Manajemen Risiko Terverifikasi'
                    : 'Verified Execution Track Record & Risk Discipline'}
                </h3>
              </div>

              <div className="divide-y divide-[var(--md-outline-subtle)]">
                {TRADING_CASE_STUDIES.map((cs) => (
                  <a
                    key={cs.id}
                    href={cs.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 first:pt-1 last:pb-1 flex items-start justify-between gap-4 group"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--md-on-surface-variant)]">
                        <span className="font-mono-num font-semibold text-[var(--md-primary)]">
                          {cs.metric}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{cs.tag}</span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold group-hover:text-[var(--md-primary)] md-transition">
                        {lang === 'id' ? cs.titleId : cs.titleEn}
                      </h4>
                      <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] leading-relaxed">
                        {lang === 'id' ? cs.summaryId : cs.summaryEn}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-primary)] md-transition" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-[28px] bg-[var(--md-surface-low)] p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[var(--md-on-surface-variant)]">
                  {lang === 'id'
                    ? 'Fokus Kedua · Content Creator, Influencer & Community Builder'
                    : 'Secondary Focus · Content Creator, Influencer & Community Builder'}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {lang === 'id'
                    ? 'Edukasi YouTube & TikTok, Host AMA Global & Agensi Web3 CHVerse'
                    : 'YouTube & TikTok Creator, Global AMA Host & CHVerse Web3 Agency'}
                </h3>
                <p className="text-[15px] leading-relaxed text-[var(--md-on-surface-variant)] max-w-2xl">
                  {lang === 'id'
                    ? 'Sebagai Founder CHVerse (sebelumnya CryptoHunters), Ferry memproduksi konten edukasi trading dan Web3 melalui @itsmefsw di YouTube (7.34K+ subscribers, 972 video), TikTok, X, dan Instagram, memoderasi sesi AMA lintas negara, serta membangun kemitraan iklan digital untuk puluhan proyek blockchain.'
                    : 'As Founder of CHVerse (formerly CryptoHunters), Ferry produces trading and Web3 educational content via @itsmefsw across YouTube (7.34K+ subscribers, 972 videos), TikTok, X, and Instagram, hosts cross-border AMA sessions, and builds digital advertising partnerships for Web3 ecosystems.'}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[var(--md-outline-subtle)]">
                {AUDIENCE_REACH_METRICS.map((item) => (
                  <div key={item.id}>
                    <p className="text-xl sm:text-2xl font-bold font-mono-num text-[var(--md-primary)]">
                      {item.value}
                    </p>
                    <p className="text-xs font-semibold mt-1">
                      {lang === 'id' ? item.labelId : item.labelEn}
                    </p>
                    <p className="text-[11px] text-[var(--md-on-surface-variant)] mt-0.5 leading-snug">
                      {lang === 'id' ? item.detailId : item.detailEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CHVerse Official Ecosystem & Telegram Directory */}
            <div className="lg:col-span-5 rounded-[28px] bg-[var(--md-tertiary-container)] text-[var(--md-on-tertiary-container)] p-7 sm:p-9 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <p className="text-xs font-semibold opacity-80">
                    {lang === 'id' ? 'Ekosistem Resmi CHVerse (ex-CryptoHunters)' : 'Official CHVerse Ecosystem (ex-CryptoHunters)'}
                  </p>
                  <Send className="w-5 h-5 opacity-80" />
                </div>

                <div className="divide-y divide-current/15">
                  {CHVERSE_CHANNELS.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 flex items-center justify-between gap-4 group"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate group-hover:underline">
                          {channel.name}
                        </p>
                        <p className="text-xs opacity-80 truncate">
                          {lang === 'id' ? channel.focusId : channel.focusEn}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md-transition" />
                    </a>
                  ))}
                </div>
              </div>

              <a
                href={PROFILE_DATA.chverseLink3Url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-surface)]/80 text-[var(--md-on-surface)] text-xs font-semibold hover:bg-[var(--md-surface)] md-transition"
              >
                <span>{lang === 'id' ? 'Lihat Profil Lengkap CHVerse di Link3' : 'View Full CHVerse Profile on Link3'}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* KOL & Exchange Media Kit Services (Recommendation #2) */}
          <div className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[var(--md-primary)]">
                  {lang === 'id' ? 'Media Kit & Layanan Kolaborasi KOL' : 'Media Kit & KOL Collaboration Formats'}
                </p>
                <h3 className="text-xl font-bold tracking-tight mt-1">
                  {lang === 'id'
                    ? 'Format Kerja Sama untuk Exchange & Proyek Web3'
                    : 'Ready-to-Book Formats for Exchanges & Web3 Teams'}
                </h3>
              </div>
              <span className="text-xs text-[var(--md-on-surface-variant)]">
                {lang === 'id' ? 'Klik layanan untuk langsung ajukan kolaborasi' : 'Select a format to pre-fill inquiry'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {KOL_SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => handleServiceClick(srv.topicValue)}
                  className="text-left rounded-[22px] bg-[var(--md-surface)] hover:bg-[var(--md-primary-container)] hover:text-[var(--md-on-primary-container)] p-5 flex flex-col justify-between gap-4 cursor-pointer md-transition group"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-mono-num text-[var(--md-primary)] group-hover:text-current">
                      {srv.format}
                    </p>
                    <h4 className="text-base font-bold tracking-tight">
                      {lang === 'id' ? srv.titleId : srv.titleEn}
                    </h4>
                    <p className="text-xs text-[var(--md-on-surface-variant)] group-hover:text-current/85 leading-relaxed">
                      {lang === 'id' ? srv.descId : srv.descEn}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--md-primary)] group-hover:text-current">
                    <span>{lang === 'id' ? 'Ajukan Jadwal' : 'Request Booking'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
