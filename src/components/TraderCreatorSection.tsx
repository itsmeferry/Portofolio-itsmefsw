import React, { useEffect, useState } from 'react';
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
  Image as ImageIcon,
  Play,
  Send,
  ShieldCheck,
  TrendingUp,
  Video,
  X,
} from 'lucide-react';
import {
  AFFILIATE_TRADING_VOLUMES,
  AFFILIATE_VOLUME_SUMMARY,
  AffiliateVolumeRecord,
  AUDIENCE_REACH_METRICS,
  CHVERSE_CHANNELS,
  EXCHANGE_PARTNERS,
  FEATURED_VIDEOS,
  FeaturedVideoItem,
  GROWTH_CHART_DATA,
  KOL_SERVICES,
  Lang,
  PROFILE_DATA,
  SIGNAL_TRADING_SETUPS,
  SignalTradingSetupItem,
  TIKTOK_TRADING_VIDEOS,
  TOKEN_PROJECTS,
  TRADING_CASE_STUDIES,
} from '../data/portfolioData';
import { ExchangeOfficialLogo, TelegramIcon, TikTokIcon, YouTubeIcon } from './BrandIcons';

interface TraderCreatorSectionProps {
  lang: Lang;
  onSelectCollaborationTopic?: (topic: string) => void;
}

type ChartMetricMode = 'reach' | 'community';
type CreatorContentFilter = 'all' | 'tiktok' | 'signal' | 'youtube';

export const TraderCreatorSection: React.FC<TraderCreatorSectionProps> = ({
  lang,
  onSelectCollaborationTopic,
}) => {
  const [activeTrack, setActiveTrack] = useState<'trader' | 'creator'>('trader');
  const [selectedTokenId, setSelectedTokenId] = useState<string>(TOKEN_PROJECTS[0].id);
  const [chartMode, setChartMode] = useState<ChartMetricMode>('reach');
  const [creatorFilter, setCreatorFilter] = useState<CreatorContentFilter>('all');
  const [selectedCreatorVideo, setSelectedCreatorVideo] = useState<FeaturedVideoItem | null>(null);
  const [selectedCreatorSignal, setSelectedCreatorSignal] = useState<SignalTradingSetupItem | null>(
    null
  );
  const [selectedProof, setSelectedProof] = useState<{
    record: AffiliateVolumeRecord;
    shotIndex: number;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProof(null);
        setSelectedCreatorVideo(null);
        setSelectedCreatorSignal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  const showCreatorTikTok = creatorFilter === 'all' || creatorFilter === 'tiktok';
  const showCreatorSignals = creatorFilter === 'all' || creatorFilter === 'signal';
  const showCreatorYouTube = creatorFilter === 'all' || creatorFilter === 'youtube';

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
                    ? `Berpengalaman aktif mengeksekusi perdagangan spot dan derivatif di ${EXCHANGE_PARTNERS.length} exchange & DEX global maupun lokal (LBank, Binance, OKX, Bybit, Bitget, BingX, MEXC, BYDFi, PINTU, Tokocrypto, Bittime, Reku, Tokenomy, Zipmex, Bitrue, BKEX, MoonXBT, NOBI, BRCDEX, Aevo, Boboo, Crex24), sekaligus memimpin analisis pasar di CHVerse Trading.`
                    : `Actively executing spot and derivatives strategies across ${EXCHANGE_PARTNERS.length} global, DEX, and Indonesian exchanges (LBank, Binance, OKX, Bybit, Bitget, BingX, MEXC, BYDFi, PINTU, Tokocrypto, Bittime, Reku, Tokenomy, Zipmex, Bitrue, BKEX, MoonXBT, NOBI, BRCDEX, Aevo, Boboo, Crex24), while leading market analysis in CHVerse Trading.`}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--md-outline-subtle)]">
                <div>
                  <p className="text-2xl font-bold font-mono-num text-[var(--md-primary)]">
                    {EXCHANGE_PARTNERS.length} Exchange
                  </p>
                  <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                    {lang === 'id' ? 'Mitra & likuiditas aktif' : 'Active exchange partners'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono-num text-[var(--md-primary)]">55+ Partner</p>
                  <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
                    {lang === 'id' ? 'Proyek Web3 & AMA CHVerse' : 'Web3 & CHVerse AMA projects'}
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
            <div className="lg:col-span-5 rounded-[28px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-7 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs font-semibold opacity-80">
                      {lang === 'id'
                        ? 'Token & Coin Project Partners (CHVerse & CV)'
                        : 'Token & Coin Project Partners (CHVerse & CV)'}
                    </p>
                    <p className="text-[11px] font-mono-num opacity-70 mt-0.5">
                      {lang === 'id'
                        ? `${TOKEN_PROJECTS.length} klaster mitra · 55+ proyek AMA & ekosistem`
                        : `${TOKEN_PROJECTS.length} partner clusters · 55+ AMA & ecosystem projects`}
                    </p>
                  </div>
                  <Coins className="w-5 h-5 opacity-80 shrink-0" />
                </div>

                <div className="grid grid-cols-2 gap-2 mb-5">
                  {TOKEN_PROJECTS.map((token) => {
                    const selected = token.id === activeToken.id;
                    return (
                      <button
                        key={token.id}
                        type="button"
                        onClick={() => setSelectedTokenId(token.id)}
                        className={`text-left px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap truncate cursor-pointer md-transition ${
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

                <div className="pt-4 border-t border-current/15 space-y-1.5">
                  <p className="text-xs font-mono-num opacity-80">
                    {activeToken.ticker} · {lang === 'id' ? activeToken.categoryId : activeToken.categoryEn}
                  </p>
                  <h4 className="text-lg font-bold">{activeToken.name}</h4>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                    {lang === 'id' ? activeToken.descriptionId : activeToken.descriptionEn}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trading Playbook & Case Studies + Recharts Growth Chart */}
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

          {/* Verified Affiliate Trading Volume Portfolio */}
          <div className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[var(--md-outline-subtle)]">
              <div>
                <p className="text-xs font-semibold text-[var(--md-primary)] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {lang === 'id'
                      ? 'Portofolio Volume Trading Afiliasi · Terverifikasi Screenshot Exchange'
                      : 'Verified Affiliate Trading Volume Portfolio · Exchange Dashboard Proofs'}
                  </span>
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
                  {lang === 'id'
                    ? `${AFFILIATE_VOLUME_SUMMARY.totalTrackedVolumeUsdt} Akumulasi Volume & ${AFFILIATE_VOLUME_SUMMARY.totalReferralsAndInvitees} Referral`
                    : `${AFFILIATE_VOLUME_SUMMARY.totalTrackedVolumeUsdt} Tracked Volume & ${AFFILIATE_VOLUME_SUMMARY.totalReferralsAndInvitees} Referrals`}
                </h3>
              </div>
              <p className="text-xs font-mono-num text-[var(--md-on-surface-variant)] shrink-0">
                {lang === 'id'
                  ? `${AFFILIATE_VOLUME_SUMMARY.verifiedExchangesCount} Exchange Terverifikasi`
                  : `${AFFILIATE_VOLUME_SUMMARY.verifiedExchangesCount} Verified Exchanges`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {AFFILIATE_TRADING_VOLUMES.map((vol) => (
                <div
                  key={vol.id}
                  className="rounded-[22px] bg-[var(--md-surface)] p-5 flex flex-col justify-between gap-4 border border-[var(--md-outline-subtle)] hover:border-[var(--md-primary)]/40 md-transition"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ExchangeOfficialLogo id={vol.exchangeId} className="w-11 h-11 shrink-0" />
                        <div className="min-w-0">
                          <h4 className="text-base font-bold tracking-tight truncate">{vol.exchangeName}</h4>
                          <p className="text-[11px] text-[var(--md-on-surface-variant)] truncate">{vol.roleLabel}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProof({ record: vol, shotIndex: 0 })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--md-primary-container)]/75 text-[var(--md-on-primary-container)] text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--md-primary)] hover:text-[var(--md-on-primary)] md-transition"
                      >
                        <ImageIcon className="w-3 h-3" />
                        <span>{lang === 'id' ? 'Bukti' : 'Proof'}</span>
                      </button>
                    </div>

                    <div>
                      <p className="text-xl sm:text-2xl font-bold font-mono-num text-[var(--md-primary)]">
                        {vol.volumeDisplay}
                      </p>
                      <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
                        {lang === 'id' ? vol.volumeSubId : vol.volumeSubEn}
                      </p>
                    </div>

                    <p className="text-xs text-[var(--md-on-surface-variant)] leading-relaxed">
                      {lang === 'id' ? vol.breakdownId : vol.breakdownEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--md-outline-subtle)] flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-num font-semibold text-[var(--md-on-surface)] truncate">
                      {vol.referralsDisplay}
                    </span>
                    <span className="font-mono-num font-semibold text-[var(--md-primary)] shrink-0">
                      {vol.commissionDisplay}
                    </span>
                  </div>
                </div>
              ))}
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
                    ? 'Sebagai Founder CHVerse (sebelumnya CryptoHunters), Ferry memproduksi konten edukasi trading, signal chart, dan Web3 melalui @itsmefsw di YouTube (7.34K+ subscribers, 972 video), TikTok, X, dan Instagram, memoderasi sesi AMA lintas negara, serta membangun kemitraan iklan digital untuk puluhan proyek blockchain.'
                    : 'As Founder of CHVerse (formerly CryptoHunters), Ferry produces trading education, signal charts, and Web3 content via @itsmefsw across YouTube (7.34K+ subscribers, 972 videos), TikTok, X, and Instagram, hosts cross-border AMA sessions, and builds digital advertising partnerships for Web3 ecosystems.'}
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

          {/* Embedded YouTube, TikTok & Signal Trading Content Hub Inside Tab 02 */}
          <div className="rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--md-outline-subtle)]">
              <div>
                <p className="text-xs font-semibold text-[var(--md-primary)]">
                  {lang === 'id'
                    ? 'Semua Konten Edukasi & Signal Trading @itsmefsw'
                    : 'All @itsmefsw YouTube, TikTok & Signal Trading Content'}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
                  {lang === 'id'
                    ? `Etalase Konten YouTube (${FEATURED_VIDEOS.length}), TikTok (${TIKTOK_TRADING_VIDEOS.length}) & Signal (${SIGNAL_TRADING_SETUPS.length})`
                    : `YouTube (${FEATURED_VIDEOS.length}), TikTok (${TIKTOK_TRADING_VIDEOS.length}) & Signal Setups (${SIGNAL_TRADING_SETUPS.length})`}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://tiktok.com/@itsmefsw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs font-semibold whitespace-nowrap shrink-0 md-transition"
                >
                  <TikTokIcon className="w-4 h-4" />
                  <span>@itsmefsw</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://youtube.com/@itsmefsw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-90 md-transition"
                >
                  <YouTubeIcon className="w-4 h-4" />
                  <span>YouTube @itsmefsw</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Platform Filter Bar */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[var(--md-surface-container)]">
              {(
                [
                  {
                    id: 'all',
                    idLabel: `Semua Konten (${FEATURED_VIDEOS.length + TIKTOK_TRADING_VIDEOS.length + SIGNAL_TRADING_SETUPS.length})`,
                    enLabel: `All Content (${FEATURED_VIDEOS.length + TIKTOK_TRADING_VIDEOS.length + SIGNAL_TRADING_SETUPS.length})`,
                  },
                  {
                    id: 'tiktok',
                    idLabel: `TikTok Trading & Signal (${TIKTOK_TRADING_VIDEOS.length})`,
                    enLabel: `TikTok Trading & Signal (${TIKTOK_TRADING_VIDEOS.length})`,
                  },
                  {
                    id: 'signal',
                    idLabel: `Signal Trading (${SIGNAL_TRADING_SETUPS.length})`,
                    enLabel: `Signal Setups (${SIGNAL_TRADING_SETUPS.length})`,
                  },
                  {
                    id: 'youtube',
                    idLabel: `YouTube (${FEATURED_VIDEOS.length})`,
                    enLabel: `YouTube (${FEATURED_VIDEOS.length})`,
                  },
                ] as { id: CreatorContentFilter; idLabel: string; enLabel: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCreatorFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition ${
                    creatorFilter === opt.id
                      ? 'bg-[var(--md-primary)] text-[var(--md-on-primary)]'
                      : 'text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                  }`}
                >
                  {lang === 'id' ? opt.idLabel : opt.enLabel}
                </button>
              ))}
            </div>

            {/* TikTok Trading & Signal Reels */}
            {showCreatorTikTok && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <TikTokIcon className="w-5 h-5" />
                    <h4 className="text-base sm:text-lg font-bold tracking-tight">
                      {lang === 'id'
                        ? 'Konten Trading, Edukasi & Signal TikTok (@itsmefsw)'
                        : 'TikTok Trading, Literacy & Signal Clips (@itsmefsw)'}
                    </h4>
                  </div>
                  <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)] hidden sm:inline">
                    2.9K+ Followers · 7.1K+ Likes
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {TIKTOK_TRADING_VIDEOS.map((tt) => (
                    <a
                      key={tt.id}
                      href={tt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-[22px] bg-[var(--md-surface)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition group border border-[var(--md-outline-subtle)]"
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
                          <span className="absolute bottom-2 left-3 text-[11px] font-mono-num font-semibold text-white">
                            {tt.tag} · {tt.dateLabel}
                          </span>
                        </div>

                        <div className="p-4 space-y-1">
                          <p className="text-[11px] font-medium text-[var(--md-primary)] truncate">
                            {lang === 'id' ? tt.topicId : tt.topicEn}
                          </p>
                          <h5 className="text-sm font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition line-clamp-2">
                            {lang === 'id' ? tt.titleId : tt.titleEn}
                          </h5>
                        </div>
                      </div>

                      <div className="px-4 pb-3.5 pt-2 border-t border-[var(--md-outline-subtle)]/70 flex items-center justify-between text-xs font-semibold text-[var(--md-on-surface-variant)] group-hover:text-[var(--md-primary)] md-transition">
                        <span>{lang === 'id' ? 'Tonton di TikTok' : 'Watch on TikTok'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Signal Trading Technical Setups */}
            {showCreatorSignals && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-[var(--md-primary-container)] text-[var(--md-primary)] flex items-center justify-center">
                      <CandlestickChart className="w-4 h-4" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold tracking-tight">
                      {lang === 'id'
                        ? 'Signal Trading, Scalping & Chart Setup (TikTok @itsmefsw · @CHVerse_Trading)'
                        : 'Signal Trading, Scalping & Chart Setups (@itsmefsw · @CHVerse_Trading)'}
                    </h4>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {SIGNAL_TRADING_SETUPS.map((sig) => (
                    <div
                      key={sig.id}
                      className="rounded-[22px] bg-[var(--md-surface)] hover:bg-[var(--md-surface-container)] overflow-hidden flex flex-col justify-between md-transition group border border-[var(--md-outline-subtle)]"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedCreatorSignal(sig)}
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
                          <span className="absolute bottom-2 left-3 text-[11px] font-mono-num font-semibold text-white">
                            {sig.timeframe} · {sig.dateLabel}
                          </span>
                        </button>

                        <div className="p-4 space-y-1.5">
                          <h5 className="text-sm sm:text-base font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition">
                            {lang === 'id' ? sig.titleId : sig.titleEn}
                          </h5>
                          <p className="text-xs text-[var(--md-on-surface-variant)] line-clamp-2 leading-relaxed">
                            {lang === 'id' ? sig.noteId : sig.noteEn}
                          </p>
                        </div>
                      </div>

                      <div className="mx-4 mb-4 pt-2.5 border-t border-[var(--md-outline-subtle)] flex items-center justify-between gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedCreatorSignal(sig)}
                          className="font-semibold text-[var(--md-primary)] hover:underline cursor-pointer"
                        >
                          {lang === 'id' ? 'Lihat Chart' : 'View Chart'}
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
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* YouTube Educational & Live Analysis Videos */}
            {showCreatorYouTube && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <YouTubeIcon className="w-5 h-5" />
                    <h4 className="text-base sm:text-lg font-bold tracking-tight">
                      {lang === 'id'
                        ? 'Video Edukasi & Live Analisa YouTube (@itsmefsw & CHVerse Official)'
                        : 'YouTube Trading Education & Live Analysis (@itsmefsw & CHVerse)'}
                    </h4>
                  </div>
                  <span className="text-xs font-mono-num text-[var(--md-on-surface-variant)] hidden sm:inline">
                    7.34K+ Subscribers · 972 Videos
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {FEATURED_VIDEOS.map((vid) => (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setSelectedCreatorVideo(vid)}
                      className="text-left rounded-[22px] bg-[var(--md-surface)] hover:bg-[var(--md-surface-container)] overflow-hidden cursor-pointer md-transition group flex flex-col justify-between border border-[var(--md-outline-subtle)]"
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
                            <span className="w-11 h-11 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] flex items-center justify-center shadow-lg group-hover:scale-105 md-transition">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </span>
                          </div>
                          <span className="absolute bottom-2.5 left-3 text-xs font-mono-num font-semibold text-white">
                            {vid.durationOrTag}
                          </span>
                        </div>

                        <div className="p-4 space-y-1">
                          <p className="text-[11px] font-medium text-[var(--md-primary)] truncate">
                            {lang === 'id' ? vid.categoryId : vid.categoryEn}
                          </p>
                          <h5 className="text-sm sm:text-base font-bold tracking-tight leading-snug group-hover:text-[var(--md-primary)] md-transition line-clamp-2">
                            {lang === 'id' ? vid.titleId : vid.titleEn}
                          </h5>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* KOL & Exchange Media Kit Services */}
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

      {/* Lightbox Modal for Embedded YouTube Video inside Tab 02 */}
      {selectedCreatorVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? selectedCreatorVideo.titleId : selectedCreatorVideo.titleEn}
          onClick={() => setSelectedCreatorVideo(null)}
        >
          <div
            className="w-full max-w-4xl rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${selectedCreatorVideo.youtubeId}?autoplay=1&rel=0`}
                title={lang === 'id' ? selectedCreatorVideo.titleId : selectedCreatorVideo.titleEn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[var(--md-primary)]">
                  {lang === 'id' ? selectedCreatorVideo.categoryId : selectedCreatorVideo.categoryEn}
                </p>
                <h3 className="text-lg font-bold tracking-tight mt-0.5">
                  {lang === 'id' ? selectedCreatorVideo.titleId : selectedCreatorVideo.titleEn}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`https://www.youtube.com/watch?v=${selectedCreatorVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'id' ? 'Tonton di YouTube' : 'Watch on YouTube'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCreatorVideo(null)}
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

      {/* Lightbox Modal for Signal Trading Chart inside Tab 02 */}
      {selectedCreatorSignal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'id' ? selectedCreatorSignal.titleId : selectedCreatorSignal.titleEn}
          onClick={() => setSelectedCreatorSignal(null)}
        >
          <div
            className="w-full max-w-3xl rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={selectedCreatorSignal.chartImageUrl}
                alt={lang === 'id' ? selectedCreatorSignal.titleId : selectedCreatorSignal.titleEn}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[var(--md-on-surface-variant)]">
                  <span className="font-mono-num font-semibold text-[var(--md-primary)]">
                    {selectedCreatorSignal.pair} · {selectedCreatorSignal.direction}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-num">
                    {selectedCreatorSignal.timeframe} · {selectedCreatorSignal.dateLabel}
                  </span>
                </p>
                <h3 className="text-lg font-bold tracking-tight mt-0.5">
                  {lang === 'id' ? selectedCreatorSignal.titleId : selectedCreatorSignal.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--md-on-surface-variant)] mt-1">
                  {lang === 'id' ? selectedCreatorSignal.noteId : selectedCreatorSignal.noteEn}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={selectedCreatorSignal.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'id' ? 'Buka Signal' : 'Open Signal'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={selectedCreatorSignal.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <TikTokIcon className="w-3.5 h-3.5" />
                  <span>TikTok @itsmefsw</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCreatorSignal(null)}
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

      {/* Screenshot Proof Lightbox Modal for Affiliate Volume */}
      {selectedProof && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProof.record.exchangeName}
          onClick={() => setSelectedProof(null)}
        >
          <div
            className="w-full max-w-3xl rounded-[28px] bg-[var(--md-surface)] text-[var(--md-on-surface)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-black flex items-center justify-center max-h-[68vh] overflow-hidden p-2">
              <img
                src={selectedProof.record.proofShots[selectedProof.shotIndex]?.imageUrl}
                alt={`${selectedProof.record.exchangeName} proof`}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[66vh] object-contain rounded-xl"
              />
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-mono-num text-[var(--md-primary)] font-semibold">
                    {selectedProof.record.volumeDisplay} · {selectedProof.record.commissionDisplay}
                  </p>
                  <h3 className="text-lg font-bold tracking-tight">
                    {selectedProof.record.exchangeName} — {selectedProof.record.proofShots[selectedProof.shotIndex]?.label}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedProof(null)}
                    aria-label="Close modal"
                    className="w-9 h-9 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {selectedProof.record.proofShots.length > 1 && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--md-outline-subtle)]">
                  {selectedProof.record.proofShots.map((shot, idx) => (
                    <button
                      key={shot.label}
                      type="button"
                      onClick={() => setSelectedProof({ record: selectedProof.record, shotIndex: idx })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer md-transition ${
                        idx === selectedProof.shotIndex
                          ? 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
                          : 'bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
