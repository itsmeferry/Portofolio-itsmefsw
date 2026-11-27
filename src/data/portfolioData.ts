export type Lang = 'id' | 'en';
export type MaterialSeed = 'cobalt' | 'emerald' | 'amber';

export interface ExchangePartner {
  id: string;
  name: string;
  listedAs: string;
  region: string;
  tier: string;
  sourceTag: string;
  eventBadgeId: string;
  eventBadgeEn: string;
  roleId: string;
  roleEn: string;
  summaryId: string;
  summaryEn: string;
  highlightsId: string[];
  highlightsEn: string[];
  url: string;
}

export interface CorporateExperience {
  id: string;
  company: string;
  logoKey: 'chverse' | 'bullets' | 'bybit' | 'cfund' | 'bitget' | 'mediakrypto' | 'visionet' | 'bei' | 'telkom';
  period: string;
  location: string;
  roleId: string;
  roleEn: string;
  category: 'crypto' | 'corporate';
  summaryId: string;
  summaryEn: string;
  highlightsId: string[];
  highlightsEn: string[];
}

export interface ExchangeEventItem {
  id: string;
  exchangeId: string;
  exchangeName: string;
  titleId: string;
  titleEn: string;
  dateLabel: string;
  format: string;
  summaryId: string;
  summaryEn: string;
  highlightMetric?: string;
  posterUrl?: string;
  url: string;
}

export interface TokenProject {
  id: string;
  name: string;
  ticker: string;
  categoryId: string;
  categoryEn: string;
  descriptionId: string;
  descriptionEn: string;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  handle: string;
  displayLabel: string;
  url: string;
  brandColor: string;
  category: 'social' | 'chverse';
  roleId: string;
  roleEn: string;
}

export interface TelegramChannel {
  id: string;
  name: string;
  focusId: string;
  focusEn: string;
  url: string;
}

export const PROFILE_DATA = {
  fullName: 'Ferry Surya Windy',
  shortName: 'Ferry Surya',
  birthPlaceDate: 'Jakarta, 17 Juli 1992',
  birthPlaceDateEn: 'Jakarta, July 17, 1992',
  genderId: 'Laki-Laki',
  genderEn: 'Male',
  nationalityId: 'Indonesia',
  nationalityEn: 'Indonesian',
  address: 'Pabuaran Tumpeng RT.004 RW.010, Kec. Karawaci, Kota Tangerang, Banten 15112',
  email: 'fsurya1992@gmail.com',
  emailSecondary: 'fsurya.windy@gmail.com',
  phonePrimary: '+62 815-8663-2947',
  whatsappNumber: '6281586632947',
  telegramPersonalUrl: 'https://t.me/FerrySurya',
  githubUrl: 'https://github.com/itsmeferry',
  photoUrl: '/assets/aistudio/1793371270397_cd9d19e2.jpg',
  linkedinUrl:
    'https://www.linkedin.com/in/ferrysurya/details/experience/?isSelfProfile=true&vieweeProfileId=ACoAAB0qggMB12I-twHj0L5WfwcY3NE7iXghYEs',
  personalLink3Url: 'https://link3.to/itsmeferry',
  chverseLink3Url: 'https://link3.to/chverse',
  chverseWebsiteUrl: 'https://chverse.id',
  binanceFeedUrl: 'https://www.binance.me/id/feed/profile/36048770',
  cvCryptoPdfUrl: '/assets/aistudio/CV_Ferry_Surya_Windy_03999483.pdf',
  cvFormalPdfUrl: '/assets/aistudio/-Ferry-_Daftar_Riwayat_Hidup.doc_5c58f1da.pdf',
  brandIconPackUrl: 'https://drive.google.com/file/d/1si3qua503pQEmnI4aPsdaWXmYJS_lijV/view?usp=drivesdk',
  valuesId:
    'Profesional Business Development di Web3 & blockchain, Trader Cryptocurrency, dan Content Creator dengan rekam jejak membangun kemitraan exchange, komunitas, dan ekspansi pasar.',
  valuesEn:
    'Business Development professional specializing in Web3 & blockchain technology, Cryptocurrency Trader, and Content Creator with a proven track record of managing client and partner ecosystems.',
};

export const EXCHANGE_PARTNERS: ExchangePartner[] = [
  {
    id: 'lbank',
    name: 'LBank',
    listedAs: 'LBank Exchange',
    region: 'Global',
    tier: 'Global Asset & Listing Exchange',
    sourceTag: '35+ Event & AMA',
    eventBadgeId: '35+ Event & AMA Kolaborasi',
    eventBadgeEn: '35+ Events & AMA Collaborations',
    roleId: 'Exchange Partner, AMA Host & Project Promoter',
    roleEn: 'Exchange Partner, AMA Host & Project Promoter',
    summaryId:
      'Menjalankan lebih dari 35 event kolaborasi bersama LBank Exchange, termasuk Voice AMA, kampanye listing token baru, dan akuisisi trader aktif melalui ekosistem CHVerse.',
    summaryEn:
      'Executed 35+ collaborative events with LBank Exchange, including Telegram Voice AMAs, token listing campaigns, and active trader onboarding via CHVerse.',
    highlightsId: [
      '35+ event kolaborasi AMA, kampanye trading & promosi listing bersama LBank',
      'Voice AMA LBank Exchange × CHVerse (Juli 2023) & koordinasi kampanye TaskOn',
    ],
    highlightsEn: [
      '35+ collaborative AMA events, trading campaigns & listing promotions with LBank',
      'LBank Exchange × CHVerse Voice AMA (July 2023) and TaskOn campaign coordination',
    ],
    url: 'https://www.lbank.com',
  },
  {
    id: 'binance',
    name: 'Binance',
    listedAs: 'Binance',
    region: 'Global',
    tier: 'Tier-1 Global Exchange',
    sourceTag: 'Binance Live & AMA',
    eventBadgeId: 'Binance Live & AMA ($200)',
    eventBadgeEn: 'Binance Live & AMA ($200)',
    roleId: 'Professional Trader, Binance Live & Feed Creator',
    roleEn: 'Professional Trader, Binance Live & Feed Creator',
    summaryId:
      'Eksekusi strategi trading spot & derivatif berlikuiditas tinggi, pembawa acara analisa market perdana di Binance Live CHVerse_Official, kreator Binance Feed, serta host AMA Binance Indonesia.',
    summaryEn:
      'High-liquidity spot and derivatives trading, live market analyst on Binance Live (CHVerse_Official), Binance Feed creator, and Binance Indonesia AMA host.',
    highlightsId: [
      'Host Live Analisa Market di Binance Live (CHVerse_Official)',
      'Crypto Hunters × Binance Indonesia AMA ($200 Reward, Juli 2020) & Binance Feed Creator',
    ],
    highlightsEn: [
      'Live Market Analysis host on Binance Live (CHVerse_Official)',
      'Crypto Hunters × Binance Indonesia AMA ($200 Reward, July 2020) & Binance Feed Creator',
    ],
    url: 'https://www.binance.com',
  },
  {
    id: 'bybit',
    name: 'Bybit',
    listedAs: 'Bybit',
    region: 'Global',
    tier: 'Derivatives & Spot Exchange',
    sourceTag: 'Brand Ambassador',
    eventBadgeId: 'Brand Ambassador & Copy Trade AMA',
    eventBadgeEn: 'Brand Ambassador & Copy Trade AMA',
    roleId: 'Brand Ambassador Exchange (2021–2022) & Derivatives Trader',
    roleEn: 'Exchange Brand Ambassador (2021–2022) & Derivatives Trader',
    summaryId:
      'Menjabat sebagai Brand Ambassador Bybit Exchange (Jan 2021 – Jan 2022), mengelola komunitas, kemitraan proyek eksternal, serta membawakan sesi Special AMA Copy Trade Bybit.',
    summaryEn:
      'Served as Bybit Exchange Brand Ambassador (Jan 2021 – Jan 2022), managing community growth, external project partnerships, and Bybit Copy Trade AMA sessions.',
    highlightsId: [
      'Brand Ambassador resmi Bybit Exchange (Jan 2021 – Jan 2022)',
      'Special AMA Bybit × Crypto Hunters: Profit Mudah dari Copy Trade & AMA Bybit Indonesia',
    ],
    highlightsEn: [
      'Official Bybit Exchange Brand Ambassador (Jan 2021 – Jan 2022)',
      'Bybit × Crypto Hunters Copy Trade Special AMA & Bybit Indonesia AMA',
    ],
    url: 'https://www.bybit.com',
  },
  {
    id: 'bitget',
    name: 'Bitget',
    listedAs: 'Bitget',
    region: 'Global',
    tier: 'Tier-1 Copy & Derivatives Exchange',
    sourceTag: 'BD Associate',
    eventBadgeId: 'BD Associate (2019–2020) & AMA',
    eventBadgeEn: 'BD Associate (2019–2020) & AMA',
    roleId: 'Business Development Associate (2019–2020) & Partner',
    roleEn: 'Business Development Associate (2019–2020) & Partner',
    summaryId:
      'Berpengalaman sebagai Business Development Associate di Bitget Exchange (Jan 2019 – Jan 2020) untuk ekspansi pasar blockchain, kripto, dan forex serta edukasi Copy Trade.',
    summaryEn:
      'Served as Business Development Associate at Bitget Exchange (Jan 2019 – Jan 2020), driving market expansion, client acquisition, and Copy Trade community education.',
    highlightsId: [
      'Business Development Associate resmi di Bitget Exchange (Jan 2019 – Jan 2020)',
      'Edukasi & AMA Copy Trade Bitget (100 USDT Reward) dan kemitraan CHVerse',
    ],
    highlightsEn: [
      'Official Business Development Associate at Bitget Exchange (Jan 2019 – Jan 2020)',
      'Bitget Copy Trade AMA (100 USDT Reward) and ongoing CHVerse partnership',
    ],
    url: 'https://www.bitget.com',
  },
  {
    id: 'okx',
    name: 'OKX',
    listedAs: 'OKX (ex-OKEx)',
    region: 'Global',
    tier: 'Tier-1 Global Exchange',
    sourceTag: 'Trading Class',
    eventBadgeId: 'OKEx ID Trading Live Class',
    eventBadgeEn: 'OKEx ID Trading Live Class',
    roleId: 'Trading Coach & CHVerse Exchange Partner',
    roleEn: 'Trading Coach & CHVerse Exchange Partner',
    summaryId:
      'Trading Coach pada sesi #TradingClassOKExID Trading Live Session bersama tim OKEx Indonesia serta mitra aktif CHVerse sejak era OKEx hingga OKX.',
    summaryEn:
      'Featured Trading Coach for #TradingClassOKExID Live Sessions with OKEx Indonesia and active CHVerse partner through the rebrand to OKX.',
    highlightsId: [
      'Narasumber Trading Coach di #TradingClassOKExID Live Session via Zoom',
      'Trading futures & perpetual contracts serta aktivasi trader komunitas CHVerse',
    ],
    highlightsEn: [
      'Featured Trading Coach for #TradingClassOKExID Live Zoom Sessions',
      'Perpetual & futures trading alongside CHVerse trader activation',
    ],
    url: 'https://www.okx.com',
  },
  {
    id: 'tokenomy',
    name: 'Tokenomy',
    listedAs: 'Tokenomy',
    region: 'Indonesia / SEA',
    tier: 'Token Launchpad & Exchange',
    sourceTag: '6+ Webinar & Live',
    eventBadgeId: '6+ Webinar & Terbukti Cuan (+35%)',
    eventBadgeEn: '6+ Webinars & Terbukti Cuan (+35%)',
    roleId: 'Featured Speaker, Live Trader & Launchpad Partner',
    roleEn: 'Featured Speaker, Live Trader & Launchpad Partner',
    summaryId:
      'Menjadi pembicara utama di lebih dari 6 webinar dan live trading resmi Tokenomy, termasuk seri Terbukti Cuan Episode 1 (+35% profit dalam 3 hari) dan Tokenomy Academy 33.',
    summaryEn:
      'Featured speaker across 6+ official Tokenomy webinars and live trading episodes, including Terbukti Cuan Ep. 1 (+35% profit in 3 days) and Tokenomy Academy 33.',
    highlightsId: [
      'Terbukti Cuan Ep. 1 bersama Tokenomy: Live trading menghasilkan +35% profit dalam 3 hari',
      'Tokenomy Academy 33 & rangkaian Webinar TokenomyX Outlook Market (2020–2021)',
    ],
    highlightsEn: [
      'Terbukti Cuan Ep. 1 with Tokenomy: Live trading achieving +35% profit in 3 days',
      'Tokenomy Academy 33 & TokenomyX Market Outlook Webinar series (2020–2021)',
    ],
    url: 'https://www.tokenomy.com',
  },
  {
    id: 'tokocrypto',
    name: 'Tokocrypto',
    listedAs: 'Tokocrypto',
    region: 'Indonesia',
    tier: 'Licensed Indonesian Exchange',
    sourceTag: 'Official AMA',
    eventBadgeId: 'AMA Tokocrypto ($100 TKO)',
    eventBadgeEn: 'Tokocrypto AMA ($100 TKO)',
    roleId: 'Community & Ecosystem Partner',
    roleEn: 'Community & Ecosystem Partner',
    summaryId:
      'Kolaborasi ekosistem kripto Indonesia bersama Tokocrypto termasuk penyelenggaraan AMA resmi berhadiah $100 TKO dan literasi aset digital nasional.',
    summaryEn:
      'Indonesian crypto ecosystem collaboration with Tokocrypto including official $100 TKO AMA sessions and regulated market education.',
    highlightsId: [
      'Penyelenggara AMA resmi Tokocrypto × Crypto Hunters ($100 TKO)',
      'Aktivasi komunitas trader teregulasi Indonesia melalui jaringan CHVerse',
    ],
    highlightsEn: [
      'Hosted official Tokocrypto × Crypto Hunters AMA ($100 TKO Prize Pool)',
      'Regulated Indonesian trader community activation via CHVerse',
    ],
    url: 'https://www.tokocrypto.com',
  },
  {
    id: 'reku',
    name: 'Reku',
    listedAs: 'Reku',
    region: 'Indonesia',
    tier: 'Licensed Crypto & US Stocks',
    sourceTag: 'Bappebti Roadshow',
    eventBadgeId: 'Reku Live AMA · Bulan Literasi Kripto',
    eventBadgeEn: 'Reku Live AMA · Crypto Literacy Month',
    roleId: 'Media & Community Roadshow Partner',
    roleEn: 'Media & Community Roadshow Partner',
    summaryId:
      'Mitra media komunitas resmi dalam rangkaian Reku Live AMA Roadshow memperingati Bulan Literasi Kripto bersama Bappebti.',
    summaryEn:
      'Official community media partner for the Reku Live AMA Roadshow celebrating Indonesia’s Crypto Literacy Month with Bappebti.',
    highlightsId: [
      'Reku Live AMA Roadshow dalam rangka Bulan Literasi Kripto bersama Bappebti',
      'Edukasi investasi kripto aman & manajemen risiko bagi investor Indonesia',
    ],
    highlightsEn: [
      'Reku Live AMA Roadshow for Bappebti’s Crypto Literacy Month',
      'Safe crypto investing and risk management literacy for Indonesian users',
    ],
    url: 'https://reku.id',
  },
  {
    id: 'pintu',
    name: 'PINTU',
    listedAs: 'PINTU',
    region: 'Indonesia',
    tier: 'OJK / CFX Regulated Exchange',
    sourceTag: 'CHVerse & CV Partner',
    eventBadgeId: 'Creator & Community Partner',
    eventBadgeEn: 'Creator & Community Partner',
    roleId: 'Local Market Partner & Content Creator',
    roleEn: 'Local Market Partner & Content Creator',
    summaryId:
      'Mitra exchange teregulasi Indonesia dalam edukasi investasi kripto yang ramah pemula serta adopsi Web3 lokal.',
    summaryEn:
      'Regulated Indonesian exchange partner focused on accessible crypto literacy and local Web3 adoption.',
    highlightsId: [
      'Konten edukasi berbahasa Indonesia di YouTube, TikTok, dan X',
      'Penghubung proyek blockchain dengan audiens investor ritel Indonesia',
    ],
    highlightsEn: [
      'Accessible Indonesian educational content on YouTube, TikTok, and X',
      'Bridging blockchain projects with Indonesian retail investors',
    ],
    url: 'https://pintu.co.id',
  },
  {
    id: 'bittime',
    name: 'Bittime',
    listedAs: 'Bittime',
    region: 'Indonesia',
    tier: 'Licensed Indonesian Exchange',
    sourceTag: 'CHVerse Partner',
    eventBadgeId: 'Community & Staking Partner',
    eventBadgeEn: 'Community & Staking Partner',
    roleId: 'Exchange Partner & Content Creator',
    roleEn: 'Exchange Partner & Content Creator',
    summaryId:
      'Kemitraan komunitas bersama Bittime dalam edukasi staking berlisensi, token emerging, dan kampanye komunitas kripto.',
    summaryEn:
      'Community partnership with Bittime covering licensed staking literacy, emerging tokens, and crypto community campaigns.',
    highlightsId: [
      'Publikasi konten pengenalan token & fitur staking lokal',
      'Kolaborasi event komunitas bersama CHVerse',
    ],
    highlightsEn: [
      'Token introduction and local staking feature content',
      'Community event collaboration with CHVerse',
    ],
    url: 'https://www.bittime.com',
  },
  {
    id: 'zipmex',
    name: 'Zipmex',
    listedAs: 'Zipmex',
    region: 'Southeast Asia',
    tier: 'Regional Exchange Partner',
    sourceTag: 'CV Partner',
    eventBadgeId: 'Regional Community Partner',
    eventBadgeEn: 'Regional Community Partner',
    roleId: 'Community Builder & Project Partner',
    roleEn: 'Community Builder & Project Partner',
    summaryId:
      'Kemitraan pengembangan komunitas regional Asia Tenggara dan promosi produk perdagangan aset kripto.',
    summaryEn:
      'Southeast Asian community growth partnership and digital asset product promotion.',
    highlightsId: [
      'Moderasi & aktivasi komunitas trader regional',
      'Pelaporan sentimen pasar & feedback pengguna lokal',
    ],
    highlightsEn: [
      'Regional trader community moderation and activation',
      'Local user sentiment feedback and market outreach',
    ],
    url: 'https://zipmex.com',
  },
  {
    id: 'boboo',
    name: 'Boboo',
    listedAs: 'Boboo Exchange',
    region: 'Global',
    tier: 'Global Digital Asset Exchange',
    sourceTag: 'CV Partner',
    eventBadgeId: 'AMA & Market Expansion Partner',
    eventBadgeEn: 'AMA & Market Expansion Partner',
    roleId: 'Project Partner & Community Promoter',
    roleEn: 'Project Partner & Community Promoter',
    summaryId:
      'Kemitraan pemasaran komunitas, penyelenggaraan sesi AMA, dan dukungan ekspansi pasar Indonesia.',
    summaryEn:
      'Community marketing partnership, AMA event hosting, and Indonesian market expansion support.',
    highlightsId: [
      'Koordinasi event AMA berbahasa Indonesia & Inggris',
      'Akuisisi anggota komunitas trader aktif',
    ],
    highlightsEn: [
      'Bilingual Indonesian–English AMA coordination',
      'Active trader community acquisition',
    ],
    url: '#events',
  },
  {
    id: 'crex24',
    name: 'Crex24',
    listedAs: 'Crex24 Exchange',
    region: 'Global',
    tier: 'Altcoin Market Exchange',
    sourceTag: 'CV Partner',
    eventBadgeId: 'Altcoin Liquidity Partner',
    eventBadgeEn: 'Altcoin Liquidity Partner',
    roleId: 'Altcoin Trader & Liquidity Partner',
    roleEn: 'Altcoin Trader & Liquidity Partner',
    summaryId:
      'Eksplorasi peluang pasar altcoin emerging serta evaluasi proyek token tahap awal.',
    summaryEn:
      'Emerging altcoin market trading and early-stage token project evaluation.',
    highlightsId: [
      'Analisis token berkapitalisasi kecil dan menengah',
      'Dokumentasi riset pasar untuk kanal riset komunitas',
    ],
    highlightsEn: [
      'Small-to-mid cap altcoin market analysis',
      'Market research documentation for community channels',
    ],
    url: '#events',
  },
];

export const EXCHANGE_EVENTS: ExchangeEventItem[] = [
  {
    id: 'evt-lbank-35',
    exchangeId: 'lbank',
    exchangeName: 'LBank Exchange',
    titleId: '35+ Event Kolaborasi, Voice AMA & Kampanye Listing LBank',
    titleEn: '35+ LBank Collaborations, Voice AMAs & Listing Campaigns',
    dateLabel: '2022 – Sekarang',
    format: 'Telegram Voice AMA · Listing Campaign · Community Growth',
    highlightMetric: '35+ Events',
    posterUrl: '/assets/posters/lbank_ama.jpg',
    summaryId:
      'Bermitra intensif bersama LBank Exchange dalam lebih dari 35 rangkaian event komunitas, termasuk sesi Telegram Voice AMA resmi bersama tim LBank (8 Juli 2023), promosi listing proyek, serta aktivasi trader Indonesia.',
    summaryEn:
      'Executed 35+ community collaboration events with LBank Exchange, including official Telegram Voice AMAs (July 8, 2023), token listing promotions, and Indonesian trader onboarding.',
    url: 'https://t.me/CHVerse/2464',
  },
  {
    id: 'evt-binance-live',
    exchangeId: 'binance',
    exchangeName: 'Binance',
    titleId: 'Live Market Analysis Perdana di Binance Live (CHVerse_Official)',
    titleEn: 'Inaugural Live Market Analysis on Binance Live (CHVerse_Official)',
    dateLabel: 'Binance Live',
    format: 'Binance Live Stream · Technical Analysis',
    highlightMetric: 'Binance Live',
    posterUrl: '/assets/posters/binance_live.jpg',
    summaryId:
      'Memimpin sesi analisa teknikal dan pembacaan tren pasar kripto secara langsung melalui kanal resmi Binance Live CHVerse_Official.',
    summaryEn:
      'Led live technical market breakdowns and trend analysis directly on the official CHVerse_Official Binance Live channel.',
    url: 'https://t.me/CHVerse_Trading/10738',
  },
  {
    id: 'evt-binance-ama',
    exchangeId: 'binance',
    exchangeName: 'Binance',
    titleId: 'Crypto Hunters × Binance Indonesia Official AMA',
    titleEn: 'Crypto Hunters × Binance Indonesia Official AMA',
    dateLabel: '27 Jul 2020',
    format: 'Community AMA · $200 Prize Pool',
    highlightMetric: '$200 Reward',
    posterUrl: '/assets/posters/binance_ama.jpg',
    summaryId:
      'Penyelenggaraan AMA kolaborasi resmi bersama Binance Indonesia membahas fitur ekosistem Binance dan edukasi pengguna lokal dengan total hadiah $200.',
    summaryEn:
      'Hosted official collaborative AMA with Binance Indonesia covering platform features and user education with a $200 reward pool.',
    url: 'https://t.me/CHVerse_Trading/1951',
  },
  {
    id: 'evt-bybit-copytrade',
    exchangeId: 'bybit',
    exchangeName: 'Bybit',
    titleId: 'Bybit × Crypto Hunters Special AMA: Profit Mudah dari Copy Trade',
    titleEn: 'Bybit × Crypto Hunters Special AMA: Copy Trade Strategy',
    dateLabel: 'Bybit Special AMA',
    format: 'Special AMA · $50 USDT Reward',
    highlightMetric: '$50 USDT',
    posterUrl: '/assets/posters/bybit_copytrade.jpg',
    summaryId:
      'Mengupas strategi penggunaan fitur Copy Trade Bybit untuk trader ritel beserta pembagian hadiah $50 USDT bagi peserta komunitas.',
    summaryEn:
      'Explored Bybit Copy Trade mechanics and risk sizing for retail traders with a $50 USDT community reward pool.',
    url: 'https://t.me/CHVerse_Trading/10720',
  },
  {
    id: 'evt-bybit-id',
    exchangeId: 'bybit',
    exchangeName: 'Bybit',
    titleId: 'Official AMA bersama Ambassador Bybit Indonesia',
    titleEn: 'Official AMA with Bybit Indonesia Ambassador',
    dateLabel: '7 Feb 2022',
    format: 'Telegram AMA · Bybit Indonesia',
    posterUrl: '/assets/posters/bybit_id_ama.jpg',
    summaryId:
      'Sesi diskusi interaktif komunitas bersama tim Bybit Indonesia membahas peluang derivatif, kampanye pengguna baru, dan produk trading Bybit.',
    summaryEn:
      'Interactive community AMA with the Bybit Indonesia team covering derivatives opportunities and user campaigns.',
    url: 'https://t.me/CHVerse_Trading/9360',
  },
  {
    id: 'evt-okex-class',
    exchangeId: 'okx',
    exchangeName: 'OKX (ex-OKEx)',
    titleId: '#TradingClassOKExID: Trading Live Session bersama OKEx Indonesia',
    titleEn: '#TradingClassOKExID: Live Trading Class with OKEx Indonesia',
    dateLabel: 'Zoom Live Class',
    format: 'Live Trading Class · $10–$15 Rebate',
    highlightMetric: 'Trading Coach',
    posterUrl: '/assets/posters/okex_class.jpg',
    summaryId:
      'Hadir sebagai Trading Coach bersama Adi (OKEx ID) membimbing open posisi live trading, manajemen risiko, dan edukasi derivatif di Zoom.',
    summaryEn:
      'Featured Trading Coach alongside Adi (OKEx ID), guiding live trade execution and risk management via Zoom.',
    url: 'https://t.me/CHVerse_Trading/3959',
  },
  {
    id: 'evt-tokenomy-cuan',
    exchangeId: 'tokenomy',
    exchangeName: 'Tokenomy',
    titleId: 'Terbukti Cuan Ep. 1 & Academy 33: Live Trading Profit 35% dalam 3 Hari',
    titleEn: 'Terbukti Cuan Ep. 1 & Academy 33: +35% Live Trading Profit in 3 Days',
    dateLabel: '2020 – 2021 (6+ Sesi)',
    format: 'Live Trading · YouTube & Webinar Series',
    highlightMetric: '+35% in 3 Days',
    posterUrl: '/assets/posters/tokenomy_cuan.jpg',
    summaryId:
      'Mencatatkan profit +35% dalam 3 hari pada segmen perdana Tokenomy "Terbukti Cuan", disertai 5+ sesi Webinar TokenomyX & Tokenomy Academy 33 (konsisten profit $1.500/bulan).',
    summaryEn:
      'Delivered +35% profit in 3 days on Tokenomy’s inaugural "Terbukti Cuan" live trading episode, plus 5+ TokenomyX Webinars and Tokenomy Academy 33.',
    url: 'https://t.me/tokenomyinfo/911',
  },
  {
    id: 'evt-bitget-ama',
    exchangeId: 'bitget',
    exchangeName: 'Bitget',
    titleId: 'AMA Bitget × Bang Pateng: Panduan Copy Trade di Bitget',
    titleEn: 'Bitget × Bang Pateng AMA: Copy Trading Mastery on Bitget',
    dateLabel: '15 Jul 2020',
    format: 'Community AMA · 100 USDT Reward',
    highlightMetric: '100 USDT',
    posterUrl: '/assets/posters/bitget_ama.jpg',
    summaryId:
      'Edukasi cara menggunakan fitur Copy Trade Bitget bersama komunitas airdrop Indonesia dengan total hadiah 100 USDT untuk 10 pemenang.',
    summaryEn:
      'Educated Indonesian crypto users on Bitget Copy Trade mechanics with a 100 USDT giveaway across 10 winners.',
    url: 'https://t.me/bangpateng_airdrop/1155',
  },
  {
    id: 'evt-tokocrypto-ama',
    exchangeId: 'tokocrypto',
    exchangeName: 'Tokocrypto',
    titleId: 'Official AMA Crypto Hunters × Tokocrypto ($100 TKO)',
    titleEn: 'Official Crypto Hunters × Tokocrypto AMA ($100 TKO)',
    dateLabel: 'AMA Series',
    format: 'Telegram AMA · $100 TKO Reward',
    highlightMetric: '$100 TKO',
    posterUrl: '/assets/posters/tokocrypto_ama.jpg',
    summaryId:
      'Menyelenggarakan sesi AMA resmi bersama Tokocrypto mengenai ekosistem exchange teregulasi Indonesia dan utilitas token TKO.',
    summaryEn:
      'Hosted official AMA with Tokocrypto covering Indonesia’s regulated exchange ecosystem and TKO token utility.',
    url: 'https://t.me/CryptoHuntersAMA/334',
  },
  {
    id: 'evt-reku-bappebti',
    exchangeId: 'reku',
    exchangeName: 'Reku',
    titleId: 'Reku Live AMA Roadshow — Bulan Literasi Kripto bersama Bappebti',
    titleEn: 'Reku Live AMA Roadshow — Bappebti Crypto Literacy Month',
    dateLabel: 'Bulan Literasi Kripto',
    format: 'Live AMA Roadshow · Bappebti',
    highlightMetric: 'Bappebti Roadshow',
    summaryId:
      'Terpilih sebagai mitra media komunitas resmi dalam rangkaian AMA Roadshow Reku mendukung program Bulan Literasi Kripto Bappebti.',
    summaryEn:
      'Selected as an official community media partner for Reku’s Live AMA Roadshow supporting Bappebti’s Crypto Literacy Month.',
    url: 'https://t.me/Reku_id/832138',
  },
  {
    id: 'evt-bityard-live',
    exchangeId: 'bybit',
    exchangeName: 'Bityard · Evolution · MTI',
    titleId: 'Live Instagram Bityard, CuanTalk YouTube & Evolution Trading Sessions',
    titleEn: 'Bityard IG Live, CuanTalk YouTube & Evolution Trading Guest Sessions',
    dateLabel: '2020 – 2023',
    format: 'IG Live · YouTube Live · Zoom Webinar',
    posterUrl: '/assets/posters/bityard_live.jpg',
    summaryId:
      'Narasumber tamu dan analis di berbagai sesi live trading komunitas: IG Live Bityard Indo (Feb 2021), CuanTalk Live YouTube (Agu 2022), Evolution Trading Indonesia (3 sesi), Moneybags Trade Indonesia (2 sesi), VCGamers × Plena Wallet AMA (Jul 2023), serta Global AToken Zoom AMA.',
    summaryEn:
      'Guest trader and analyst across Bityard Indo IG Live (Feb 2021), CuanTalk YouTube Live (Aug 2022), Evolution Trading Indonesia (3 sessions), Moneybags Trade Indonesia (2 sessions), VCGamers × Plena Wallet AMA (Jul 2023), and Global AToken Zoom AMA.',
    url: 'https://t.me/CHVerse_Trading/6106',
  },
];

export const CORPORATE_EXPERIENCE: CorporateExperience[] = [
  {
    id: 'chverse',
    company: 'CHVerse Official',
    logoKey: 'chverse',
    period: 'Oct 2018 – Present',
    location: 'Indonesia · chverse.id',
    roleId: 'CEO & Founder Community Cryptocurrency',
    roleEn: 'CEO & Founder Community Cryptocurrency',
    category: 'crypto',
    summaryId:
      'Mendirikan dan memimpin CHVerse Official (sebelumnya CryptoHunters) sebagai komunitas cryptocurrency serta agensi digital Web3 yang mengelola puluhan kemitraan exchange dan proyek blockchain.',
    summaryEn:
      'Founded and leads CHVerse Official (formerly CryptoHunters), managing the cryptocurrency community and coordinating strategic partnerships across global exchanges and Web3 ecosystems.',
    highlightsId: [
      'Managed community dan koordinasi kemitraan dengan 13 exchange serta 30+ proyek Web3',
      'Menyelenggarakan puluhan AMA, Binance Live, webinar edukasi, dan kampanye growth',
    ],
    highlightsEn: [
      'Managed community operations and coordinated partnerships across 13 exchanges and 30+ Web3 projects',
      'Produced dozens of AMAs, Binance Live market sessions, webinars, and growth campaigns',
    ],
  },
  {
    id: 'bullets-finance',
    company: 'Bullets Finance',
    logoKey: 'bullets',
    period: 'Jan 2022 – Jul 2023',
    location: 'Web3 / DeFi Ecosystem',
    roleId: 'Business Development Cryptocurrency',
    roleEn: 'Business Development Cryptocurrency',
    category: 'crypto',
    summaryId:
      'Mengelola komunitas, mengoordinasikan kemitraan strategis, mengidentifikasi pasar baru, memahami kebutuhan klien, serta memperluas basis pengguna proyek DeFi.',
    summaryEn:
      'Managed community growth, coordinated strategic partnerships, identified new markets, understood client needs, and expanded the active user base.',
    highlightsId: [
      'Managed community dan koordinasi kemitraan strategis antar ekosistem Web3',
      'Identifikasi peluang pasar baru, riset kebutuhan klien, dan ekspansi basis pengguna',
    ],
    highlightsEn: [
      'Managed community and coordinated strategic partnerships across Web3 ecosystems',
      'Identified new markets, assessed client needs, and expanded user adoption',
    ],
  },
  {
    id: 'bybit-ambassador',
    company: 'Bybit Exchange',
    logoKey: 'bybit',
    period: 'Jan 2021 – Jan 2022',
    location: 'Global / Indonesia',
    roleId: 'Brand Ambassador Exchange',
    roleEn: 'Brand Ambassador Exchange',
    category: 'crypto',
    summaryId:
      'Menjabat sebagai Brand Ambassador resmi Bybit Exchange untuk mengelola komunitas, mengoordinasikan kemitraan, dan membangun hubungan dengan proyek eksternal.',
    summaryEn:
      'Represented Bybit Exchange as Brand Ambassador, managing community operations, coordinating partnerships, and building relationships with external Web3 projects.',
    highlightsId: [
      'Mengelola komunitas trader & mengoordinasikan kemitraan lokal maupun regional',
      'Membangun relasi bisnis dengan proyek blockchain eksternal untuk kolaborasi Bybit',
    ],
    highlightsEn: [
      'Managed trader community engagement and coordinated local/regional partnerships',
      'Built strategic relationships with external Web3 projects for Bybit collaborations',
    ],
  },
  {
    id: 'pt-cfund',
    company: 'PT. CFUND',
    logoKey: 'cfund',
    period: 'Jan 2020 – Des 2022',
    location: 'Indonesia',
    roleId: 'Professional Trader',
    roleEn: 'Professional Trader',
    category: 'crypto',
    summaryId:
      'Bertindak sebagai Professional Trader yang menganalisis data finansial historis maupun berjalan, mengevaluasi performa aset terkini, serta mengidentifikasi tren pasar.',
    summaryEn:
      'Executed institutional-style market strategies by analyzing current and historical financial data, evaluating recent asset performance, and identifying macro and technical trends.',
    highlightsId: [
      'Menganalisis data pasar finansial terkini dan historis untuk eksekusi posisi',
      'Mengevaluasi performa instrumen aset dan memetakan tren pergerakan pasar',
    ],
    highlightsEn: [
      'Analyzed current and historical financial data to inform trading decisions',
      'Evaluated recent financial performance and identified emerging market trends',
    ],
  },
  {
    id: 'bitget-bd',
    company: 'Bitget Exchange',
    logoKey: 'bitget',
    period: 'Jan 2019 – Jan 2020',
    location: 'Global / Indonesia',
    roleId: 'Business Development Associate',
    roleEn: 'Business Development Associate',
    category: 'crypto',
    summaryId:
      'Menjalankan pengembangan bisnis dan penjualan di bidang blockchain, mata uang digital, serta perdagangan forex, sekaligus memperluas penetrasi pasar pengguna baru.',
    summaryEn:
      'Drove business development and sales across blockchain, digital currency, and forex markets while identifying new territories and expanding the user base.',
    highlightsId: [
      'Pengalaman langsung business development & sales di sektor blockchain, kripto, dan forex',
      'Identifikasi pasar baru, pemetaan kebutuhan klien, dan akuisisi pengguna aktif',
    ],
    highlightsEn: [
      'Hands-on business development and sales in blockchain, cryptocurrency, and forex',
      'Identified new markets, analyzed client requirements, and scaled user acquisition',
    ],
  },
  {
    id: 'mediakrypto',
    company: 'Media Kripto Official',
    logoKey: 'mediakrypto',
    period: 'Pengalaman Kerja · Past Role',
    location: 'Indonesia',
    roleId: 'Chief Executive Officer (CEO) & Crypto Strategist',
    roleEn: 'Chief Executive Officer (CEO) & Crypto Strategist',
    category: 'crypto',
    summaryId:
      'Pengalaman memimpin media kripto independen yang berfokus pada berita blockchain, edukasi pasar aset digital, kemitraan proyek, serta penyelenggaraan AMA.',
    summaryEn:
      'Prior leadership experience directing an independent crypto media publication covering blockchain news, market literacy, project partnerships, and AMAs.',
    highlightsId: [
      'Membangun fondasi kemitraan awal dengan berbagai exchange & proyek token',
      'Mengelola editorial berita kripto dan manajemen komunitas lokal',
    ],
    highlightsEn: [
      'Established early partnerships across crypto exchanges and token teams',
      'Managed crypto editorial publishing and Indonesian community operations',
    ],
  },
  {
    id: 'visionet-leader',
    company: 'PT. Visionet Data International',
    logoKey: 'visionet',
    period: 'Jan 2013 – Jan 2018',
    location: 'Project Meikarta & Operasional IT',
    roleId: 'Project Leader Information Technology',
    roleEn: 'Project Leader Information Technology',
    category: 'corporate',
    summaryId:
      'Memimpin proyek infrastruktur teknologi informasi secara menyeluruh (end-to-end), termasuk koordinasi tim teknis, pembagian tugas, pemantauan progres, serta sertifikasi DSN Level III & SPL Toolbox.',
    summaryEn:
      'Managed complex IT infrastructure projects from start to finish, coordinating project teams, assigning tasks, monitoring milestones, and holding DSN Level III & SPL Toolbox certifications.',
    highlightsId: [
      'Mengelola proyek IT kompleks dari perencanaan hingga implementasi (2013–2018)',
      'Koordinasi tim IT Support & Network, penugasan anggota, serta kontrol SLA',
    ],
    highlightsEn: [
      'Managed complex IT projects from initiation to completion (2013–2018)',
      'Coordinated and led project teams, task allocation, and delivery monitoring',
    ],
  },
  {
    id: 'bei',
    company: 'Bursa Efek Indonesia (BEI / IDX)',
    logoKey: 'bei',
    period: '2011 – 2012',
    location: 'Jakarta',
    roleId: 'Security Officer',
    roleEn: 'Security Officer',
    category: 'corporate',
    summaryId:
      'Menjaga integritas keamanan fisik dan ketertiban lingkungan kerja di pusat pasar modal Indonesia, Bursa Efek Indonesia.',
    summaryEn:
      'Maintained physical security and operational order at the Indonesia Stock Exchange (IDX), Indonesia’s central capital market hub.',
    highlightsId: [
      'Pengalaman langsung di atmosfer bursa keuangan nasional sejak usia muda',
      'Kedisiplinan tinggi, prosedur kepatuhan, dan komunikasi profesional',
    ],
    highlightsEn: [
      'Early immersion in Indonesia’s central financial exchange environment',
      'Strict compliance discipline and professional stakeholder communication',
    ],
  },
  {
    id: 'telkom',
    company: 'PT. Telkom, Tbk (ISDC Kandatel Bogor)',
    logoKey: 'telkom',
    period: 'Praktek Kerja Industri',
    location: 'Bogor Lt. 4',
    roleId: 'IT & Network Maintenance Intern (Bersertifikat)',
    roleEn: 'IT & Network Maintenance Intern (Certified)',
    category: 'corporate',
    summaryId:
      'Menjalankan perawatan perangkat keras PC & laptop serta pemeliharaan jaringan komputer di unit ISDC Telkom Bogor.',
    summaryEn:
      'Executed PC/laptop hardware servicing and computer network maintenance within Telkom Indonesia’s ISDC Bogor division.',
    highlightsId: ['Troubleshooting jaringan komputer & perakitan perangkat keras bersertifikat'],
    highlightsEn: ['Certified hands-on network troubleshooting and hardware maintenance'],
  },
];

export const TOKEN_PROJECTS: TokenProject[] = [
  {
    id: 'vcgamers',
    name: 'VCGamers & TaskOn',
    ticker: 'VCG · WEB3',
    categoryId: 'CHVerse Ecosystem Partner',
    categoryEn: 'CHVerse Ecosystem Partner',
    descriptionId:
      'Kolaborasi kampanye komunitas Web3, NFT badges, serta AMA With Dev bersama VCGamers, Plena Wallet, dan platform TaskOn.',
    descriptionEn:
      'Web3 community campaign collaborations, NFT badges, and AMA With Dev sessions alongside VCGamers, Plena Wallet, and TaskOn.',
  },
  {
    id: 'nusa-laika',
    name: 'NUSA · Laika AI · Inery',
    ticker: 'DEFI · AI · DLT',
    categoryId: 'CHVerse Project Partner',
    categoryEn: 'CHVerse Project Partner',
    descriptionId:
      'Promosi protokol DeFi lintas-chain, Web3 AI, dan infrastruktur DLT melalui edukasi serta sesi AMA CHVerse.',
    descriptionEn:
      'Cross-chain DeFi, Web3 AI, and DLT protocol promotion via CHVerse community education and AMA sessions.',
  },
  {
    id: 'major-ecosystems',
    name: 'Solana · Avalanche · Aave',
    ticker: 'L1 · DEFI',
    categoryId: 'CHVerse Partner Network',
    categoryEn: 'CHVerse Partner Network',
    descriptionId:
      'Partisipasi ekosistem & kampanye edukasi bersama jaringan Layer-1 dan DeFi global seperti Solana, Avalanche, PancakeSwap, The Sandbox, IoTeX, dan Zilliqa.',
    descriptionEn:
      'Ecosystem outreach and community education across global Layer-1 and DeFi protocols including Solana, Avalanche, PancakeSwap, The Sandbox, IoTeX, and Zilliqa.',
  },
  {
    id: 'idrt',
    name: 'Rupiah Token (IDRT)',
    ticker: 'IDRT',
    categoryId: 'Stablecoin Rupiah',
    categoryEn: 'IDR Stablecoin',
    descriptionId:
      'Edukasi penggunaan stablecoin berbasis Rupiah untuk efisiensi transaksi antar-exchange di Indonesia.',
    descriptionEn:
      'Education on Rupiah-backed stablecoin utility for cross-exchange liquidity and settlement in Indonesia.',
  },
  {
    id: 'arcs-npcoin',
    name: 'ARCS (ARX) & NPCOIN',
    ticker: 'ARX · SCH',
    categoryId: 'CV Token Partner',
    categoryEn: 'CV Token Partner',
    descriptionId:
      'Dukungan aktivasi komunitas Indonesia, promosi proyek, dan moderasi diskusi komunitas.',
    descriptionEn: 'Indonesian community activation, project promotion, and community moderation.',
  },
  {
    id: 'mor-2key-sow',
    name: 'MOR · 2Key · SOW Token',
    ticker: 'MOR · 2KEY · SOW',
    categoryId: 'CV Token Partner',
    categoryEn: 'CV Token Partner',
    descriptionId:
      'Translasi materi proyek ID–EN, promosi smart-link Web3, dan manajemen kampanye AMA komunitas.',
    descriptionEn:
      'Bilingual ID–EN project translation, Web3 smart-link promotion, and AMA campaign management.',
  },
];

export const CHVERSE_CHANNELS: TelegramChannel[] = [
  {
    id: 'chv-channel',
    name: 'CHVerse Channel',
    focusId: 'Pengumuman resmi, riset proyek & insight Web3 (@CHVerse)',
    focusEn: 'Official announcements, project research & Web3 insights (@CHVerse)',
    url: 'https://t.me/CHVerse',
  },
  {
    id: 'chv-chat',
    name: 'CHVerse Community Chat',
    focusId: 'Diskusi komunitas terbuka, AMA & kolaborasi (@CHVerse_Chat)',
    focusEn: 'Open community discussion, AMAs & collaboration (@CHVerse_Chat)',
    url: 'https://t.me/CHVerse_Chat',
  },
  {
    id: 'chv-trading',
    name: 'CHVerse Trading',
    focusId: 'Analisis teknikal, price action & manajemen risiko (@CHVerse_Trading)',
    focusEn: 'Technical setups, price action & risk management (@CHVerse_Trading)',
    url: 'https://t.me/CHVerse_Trading',
  },
  {
    id: 'chv-x',
    name: 'CHVerse on X (@CHVerse_ID)',
    focusId: 'Update resmi agensi digital, kampanye & kolaborasi Web3',
    focusEn: 'Official digital agency updates, campaigns & Web3 collaborations',
    url: 'https://x.com/CHVerse_ID',
  },
  {
    id: 'chv-link3',
    name: 'CHVerse Link3 Hub',
    focusId: 'Direktori lengkap mitra exchange, proyek & ekosistem (link3.to/chverse)',
    focusEn: 'Complete directory of exchange & project partners (link3.to/chverse)',
    url: 'https://link3.to/chverse',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@itsmefsw',
    displayLabel: '@itsmefsw',
    url: 'https://youtube.com/@itsmefsw',
    brandColor: '#FF0000',
    category: 'social',
    roleId: 'Content Creator & Edukasi Kripto',
    roleEn: 'Content Creator & Crypto Education',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@itsmefsw',
    displayLabel: '@itsmefsw',
    url: 'https://tiktok.com/@itsmefsw',
    brandColor: '#010101',
    category: 'social',
    roleId: 'Video Singkat Trading & Web3',
    roleEn: 'Short-Form Trading & Web3 Video',
  },
  {
    id: 'twitter',
    platform: 'X',
    handle: '@itsmefsw',
    displayLabel: '@itsmefsw',
    url: 'https://x.com/@itsmefsw',
    brandColor: '#0F1419',
    category: 'social',
    roleId: 'Update Pasar & Thread Kripto',
    roleEn: 'Market Updates & Crypto Threads',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@itsmefsw',
    displayLabel: '@itsmefsw',
    url: 'https://instagram.com/@itsmefsw',
    brandColor: '#E4405F',
    category: 'social',
    roleId: 'Profil & Highlight Kreator',
    roleEn: 'Creator Profile & Highlights',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'Ferry Surya Windy',
    displayLabel: 'Ferry Surya Windy',
    url: 'https://www.facebook.com/share/1PntSk66yB/',
    brandColor: '#1877F2',
    category: 'social',
    roleId: 'Komunitas & Publikasi Sosial',
    roleEn: 'Social Community & Outreach',
  },
  {
    id: 'telegram-personal',
    platform: 'Telegram',
    handle: '@FerrySurya',
    displayLabel: 't.me/FerrySurya',
    url: 'https://t.me/FerrySurya',
    brandColor: '#26A5E4',
    category: 'social',
    roleId: 'DM Langsung & Kolaborasi Bisnis',
    roleEn: 'Direct DM & Business Collaboration',
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: '@itsmeferry',
    displayLabel: 'github.com/itsmeferry',
    url: 'https://github.com/itsmeferry',
    brandColor: '#24292F',
    category: 'social',
    roleId: 'Android, Apple (iOS) & Web3 Builder',
    roleEn: 'Android, Apple (iOS) & Web3 App Builder',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'linkedin.com/in/ferrysurya',
    displayLabel: 'Ferry Surya Windy',
    url: 'https://www.linkedin.com/in/ferrysurya/details/experience/?isSelfProfile=true&vieweeProfileId=ACoAAB0qggMB12I-twHj0L5WfwcY3NE7iXghYEs',
    brandColor: '#0A66C2',
    category: 'social',
    roleId: 'Profil Karier & Pengalaman Kerja',
    roleEn: 'Career Profile & Work History',
  },
  {
    id: 'medium',
    platform: 'Medium',
    handle: '@fsurya1992',
    displayLabel: '@fsurya1992',
    url: 'https://medium.com/@fsurya1992',
    brandColor: '#18181B',
    category: 'social',
    roleId: 'Artikel & Catatan Riset Kripto',
    roleEn: 'Crypto Articles & Research Notes',
  },
  {
    id: 'personal-link3',
    platform: 'Link3 Personal',
    handle: 'link3.to/itsmeferry',
    displayLabel: 'link3.to/itsmeferry',
    url: 'https://link3.to/itsmeferry',
    brandColor: '#0B0F17',
    category: 'social',
    roleId: 'Arsip Event, AMA & Web3 Profile',
    roleEn: 'Event Archive, AMAs & Web3 Profile',
  },
  {
    id: 'chverse-link3',
    platform: 'CHVerse Link3 Hub',
    handle: 'link3.to/chverse',
    displayLabel: 'link3.to/chverse',
    url: 'https://link3.to/chverse',
    brandColor: '#0B0F17',
    category: 'chverse',
    roleId: 'Profil Lengkap CHVerse & Partner',
    roleEn: 'Full CHVerse Profile & Partners',
  },
  {
    id: 'chverse-x',
    platform: 'CHVerse on X',
    handle: '@CHVerse_ID',
    displayLabel: '@CHVerse_ID',
    url: 'https://x.com/CHVerse_ID',
    brandColor: '#0F1419',
    category: 'chverse',
    roleId: 'Akun Resmi Komunitas CHVerse',
    roleEn: 'Official CHVerse Community X',
  },
  {
    id: 'telegram',
    platform: 'CHVerse Telegram',
    handle: 't.me/CHVerse',
    displayLabel: 't.me/CHVerse',
    url: 'https://t.me/CHVerse',
    brandColor: '#26A5E4',
    category: 'chverse',
    roleId: 'Kanal Resmi CHVerse & Trading',
    roleEn: 'Official CHVerse & Trading Channel',
  },
];

export const EDUCATION_AND_CERTS = {
  formal: [
    {
      period: 'Jul 2007 – Jul 2010',
      school: 'SMK Telkom Sandhy Putra Jakarta',
      note: 'Computer & Network Engineering · Berijazah',
    },
    { period: '2004 – 2007', school: 'SMP Negeri 2 Pasar Kemis', note: 'Berijazah' },
    { period: '1998 – 2004', school: 'SD Negeri Pangadegan 4', note: 'Berijazah' },
    { period: '1995 – 1998', school: 'TK Anugerah', note: 'Berijazah' },
  ],
  certifications: [
    {
      year: '2017',
      title: 'Leadership & Entrepreneur Certificate / SPL Toolbox Training',
      issuer: 'PT. Visionet Data International (Bersertifikat)',
    },
    {
      year: '2015',
      title: 'DSN Level III (Desktop Server Network)',
      issuer: 'PT. Visionet Data International (Bersertifikat)',
    },
    {
      year: '2011',
      title: 'STTC Programmer Certificated Visual Basic',
      issuer: 'STTC (Bersertifikat)',
    },
    {
      year: '2010',
      title: 'Cisco CCNA Networking Academy & Computer Network Engineering',
      issuer: 'Cisco Networking Academy · SMK Telkom (Bersertifikat)',
    },
  ],
  organizations: [
    { period: '2009 – 2010', role: 'Ketua Organisasi "PERMADA" di Tangerang' },
    { period: '2007 – 2009', role: 'OSIS SMK Telkom Sandhy Putra Jakarta' },
    { period: '2007 – 2008', role: 'ROHIS SMK Telkom Sandhy Putra Jakarta' },
  ],
  skillsCryptoCreator: [
    'Professional Cryptocurrency Trader',
    'Business Development (Web3, Blockchain & Exchange)',
    'YouTube & TikTok Content Creator',
    'Financial Market Technical Analysis (85%)',
    'Community Manager & Forum Builder (CHVerse)',
    'AMA Project Promotion & Hosting',
    'Indonesian – English Translator (Active)',
    'Project Management & Multi-Project Execution',
    'Team Communication & Cross-Partner Coordination (80%)',
  ],
  skillsAppBuilder: [
    'Android & Apple (iOS/macOS) App Development',
    'Web3 dApps, Wallet & Smart Contract Integration',
    'Cross-Platform UI (Material You 17 & SwiftUI)',
    'Full-Stack Mobile Backend (Supabase, WebSocket & AI)',
    'Visual Basic Programming Foundation (STTC Certified)',
    'Analytical & Problem Solving (90%)',
  ],
  skillsBasicIT: [
    'Network Engineering (TCP/IP, LAN, Router & Troubleshooting)',
    'Server Configuration & Desktop Server Network (DSN III)',
    'OS Installation & System Setup',
    'PC & Laptop Assembly & Hardware Maintenance',
    'Microsoft Office Suite (Word, Excel, PowerPoint, Access)',
    'Graphic Design (CorelDraw & Adobe Photoshop)',
  ],
};

export const SKILL_EXPERIENCE_MAP: Record<string, string[]> = {
  'Professional Cryptocurrency Trader': ['pt-cfund', 'chverse', 'binance', 'okx', 'bybit', 'tokenomy'],
  'Business Development (Web3, Blockchain & Exchange)': [
    'bullets-finance',
    'bitget-bd',
    'bybit-ambassador',
    'chverse',
    'lbank',
    'bitget',
    'bybit',
  ],
  'YouTube & TikTok Content Creator': ['chverse', 'mediakrypto', 'pintu', 'bittime', 'tokenomy'],
  'Financial Market Technical Analysis (85%)': ['pt-cfund', 'chverse', 'binance', 'bybit', 'okx', 'tokenomy'],
  'Project Management & Multi-Project Execution': ['visionet-leader', 'chverse', 'bullets-finance'],
  'Team Communication & Cross-Partner Coordination (80%)': [
    'chverse',
    'bybit-ambassador',
    'visionet-leader',
    'lbank',
    'reku',
  ],
  'Community Manager & Forum Builder (CHVerse)': [
    'chverse',
    'bullets-finance',
    'bybit-ambassador',
    'tokocrypto',
    'reku',
    'lbank',
  ],
  'AMA Project Promotion & Hosting': ['chverse', 'mediakrypto', 'lbank', 'binance', 'tokocrypto', 'reku', 'bitget', 'boboo'],
  'Indonesian – English Translator (Active)': ['chverse', 'mediakrypto', 'lbank', 'boboo'],
  'Android & Apple (iOS/macOS) App Development': ['visionet-leader', 'chverse'],
  'Web3 dApps, Wallet & Smart Contract Integration': ['chverse', 'bullets-finance', 'bitget-bd'],
  'Cross-Platform UI (Material You 17 & SwiftUI)': ['chverse', 'visionet-leader'],
  'Full-Stack Mobile Backend (Supabase, WebSocket & AI)': ['visionet-leader', 'chverse'],
  'Visual Basic Programming Foundation (STTC Certified)': ['visionet-leader', 'telkom'],
  'Analytical & Problem Solving (90%)': ['pt-cfund', 'visionet-leader', 'bei'],
  'Network Engineering (TCP/IP, LAN, Router & Troubleshooting)': ['visionet-leader', 'telkom'],
  'Server Configuration & Desktop Server Network (DSN III)': ['visionet-leader', 'telkom'],
  'OS Installation & System Setup': ['visionet-leader', 'telkom'],
  'PC & Laptop Assembly & Hardware Maintenance': ['telkom', 'visionet-leader'],
  'Microsoft Office Suite (Word, Excel, PowerPoint, Access)': ['visionet-leader', 'bei', 'chverse'],
  'Graphic Design (CorelDraw & Adobe Photoshop)': ['chverse', 'mediakrypto'],
};

export interface BuiltAppProject {
  id: string;
  name: string;
  version: string;
  categoryId: string;
  categoryEn: string;
  platforms: string;
  taglineId: string;
  taglineEn: string;
  descriptionId: string;
  descriptionEn: string;
  highlightsId: string[];
  highlightsEn: string[];
  techStack: string[];
  githubUrl: string;
}

export const FEATURED_APP_BUILDS: BuiltAppProject[] = [
  {
    id: 'wargakita-17',
    name: 'WargaKITA-17',
    version: 'v1.17.0 · Build 29',
    categoryId: 'Non-Web3 · Android & Web App',
    categoryEn: 'Non-Web3 · Android & Web App',
    platforms: 'Android APK · Desktop Navigation Rail · Web',
    taglineId: 'Aplikasi Administrasi, Keuangan Kas & Layanan Warga Real-Time (Material 3 Expressive)',
    taglineEn: 'Real-Time Community Finance, Resident Administration & AI Assistant App (Material 3 Expressive)',
    descriptionId:
      'Aplikasi produksi untuk pengelolaan data warga, iuran tahunan lintas tahun, pembukuan kas RT transparan, kalender kegiatan, dan asisten AI NawakAI dengan desain Android 17 (Material 3 Expressive) serta 4 palet dinamis.',
    descriptionEn:
      'Production Android & Web application for resident records, multi-year dues tracking, transparent cash flow ledgers, activity calendars, and NawakAI assistant built with Android 17 Material 3 Expressive and 4 dynamic palettes.',
    highlightsId: [
      'In-App APK Auto-Updater dengan progress bar MB real-time & Package Installer Android',
      'Supabase PostgreSQL + RLS, Auth, Storage, Edge Functions & server WebSocket real-time',
      '4 Palet Material You + Light/Dark/Auto, 14 hak akses granular, & laporan kas PDF',
    ],
    highlightsEn: [
      'In-App APK Auto-Updater with real-time MB progress & native Android Package Installer trigger',
      'Supabase PostgreSQL + RLS, Auth, Storage, Edge Functions & real-time WebSocket sync',
      '4 Material You palettes + Light/Dark/Auto, 14 granular permissions & PDF financial reports',
    ],
    techStack: ['Android APK', 'React / TypeScript', 'Material 3 Expressive', 'Supabase + RLS', 'WebSocket', 'NawakAI'],
    githubUrl: 'https://github.com/itsmeferry/WargaKITA-17',
  },
];


export interface FeaturedVideoItem {
  id: string;
  youtubeId: string;
  titleId: string;
  titleEn: string;
  categoryId: string;
  categoryEn: string;
  thumbnailUrl: string;
  durationOrTag: string;
}

export const FEATURED_VIDEOS: FeaturedVideoItem[] = [
  {
    id: 'vid-binance-unbox',
    youtubeId: 'vhicSn6VtfU',
    titleId: 'Unboxing Mystery Box Dari Binance Exchange',
    titleEn: 'Official Binance Exchange Mystery Box Unboxing',
    categoryId: 'Kolaborasi Exchange · YouTube @itsmefsw',
    categoryEn: 'Exchange Collaboration · YouTube @itsmefsw',
    thumbnailUrl: '/assets/videos/vhicSn6VtfU.jpg',
    durationOrTag: 'Binance Merch',
  },
  {
    id: 'vid-obras-blockchain',
    youtubeId: 'HlalBpULwEo',
    titleId: 'OBRAS "Obrolan Santuy": Pro & Kontra Blockchain di Indonesia',
    titleEn: 'OBRAS Talkshow: Blockchain Pros & Cons in Indonesia',
    categoryId: 'Diskusi Web3 · w/ Kurnia Bijaksana',
    categoryEn: 'Web3 Discussion · w/ Kurnia Bijaksana',
    thumbnailUrl: '/assets/videos/HlalBpULwEo.jpg',
    durationOrTag: 'Web3 Talkshow',
  },
  {
    id: 'vid-anti-binary',
    youtubeId: 'ppuVne8NUFY',
    titleId: 'Edukasi Trader: Bahaya & Realita Skema Binary Option',
    titleEn: 'Trader Education: Exposing Binary Option Traps',
    categoryId: 'Edukasi Risk Management · @itsmefsw',
    categoryEn: 'Risk Literacy · @itsmefsw',
    thumbnailUrl: '/assets/videos/ppuVne8NUFY.jpg',
    durationOrTag: 'Market Literacy',
  },
  {
    id: 'vid-binance-pkg',
    youtubeId: 'AwoaicwVP6M',
    titleId: 'Paket Resmi Dari Binance Exchange — Review & Komunitas',
    titleEn: 'Official Package From Binance Exchange — Creator Review',
    categoryId: 'Short & Showcase · @itsmefsw',
    categoryEn: 'Creator Showcase · @itsmefsw',
    thumbnailUrl: '/assets/videos/AwoaicwVP6M.jpg',
    durationOrTag: 'Binance Creator',
  },
];

export interface OfficialPosterItem {
  id: string;
  titleId: string;
  titleEn: string;
  partner: string;
  dateLabel: string;
  posterUrl: string;
  linkUrl: string;
  highlight: string;
}

export const OFFICIAL_POSTER_HIGHLIGHTS: OfficialPosterItem[] = [
  {
    id: 'poster-tokenomy-cuan',
    titleId: 'Terbukti Cuan Ep. 1: Profit +35% dalam 3 Hari',
    titleEn: 'Terbukti Cuan Ep. 1: +35% Profit in 3 Days',
    partner: 'Tokenomy',
    dateLabel: 'Live Trading',
    posterUrl: '/assets/posters/tokenomy_cuan.jpg',
    linkUrl: 'https://t.me/tokenomyinfo/911',
    highlight: '+35% Live ROI',
  },
  {
    id: 'poster-lbank-ama',
    titleId: 'Voice AMA Resmi LBank Exchange × CHVerse',
    titleEn: 'Official LBank Exchange × CHVerse Voice AMA',
    partner: 'LBank Exchange',
    dateLabel: '8 Jul 2023',
    posterUrl: '/assets/posters/lbank_ama.jpg',
    linkUrl: 'https://t.me/CHVerse/2464',
    highlight: '35+ Event Series',
  },
  {
    id: 'poster-binance-live',
    titleId: 'Live Analisa Market Perdana di Binance Live',
    titleEn: 'Inaugural Live Market Analysis on Binance Live',
    partner: 'Binance Live',
    dateLabel: 'CHVerse_Official',
    posterUrl: '/assets/posters/binance_live.jpg',
    linkUrl: 'https://t.me/CHVerse_Trading/10738',
    highlight: 'Live Stream',
  },
  {
    id: 'poster-okex-class',
    titleId: '#TradingClassOKExID Trading Live Session',
    titleEn: '#TradingClassOKExID Live Trading Session',
    partner: 'OKX (ex-OKEx)',
    dateLabel: 'Zoom Class',
    posterUrl: '/assets/posters/okex_class.jpg',
    linkUrl: 'https://t.me/CHVerse_Trading/3959',
    highlight: 'Trading Coach',
  },
  {
    id: 'poster-tokenomy-academy',
    titleId: 'Tokenomy Academy 33: Konsisten Profit $1.500/Bulan',
    titleEn: 'Tokenomy Academy 33: Consistent $1,500/Month Strategy',
    partner: 'Tokenomy',
    dateLabel: 'Academy 33',
    posterUrl: '/assets/posters/tokenomy_academy33.jpg',
    linkUrl: 'https://t.me/tokenomyinfo/943',
    highlight: 'Case Study',
  },
  {
    id: 'poster-bybit-copy',
    titleId: 'Bybit × Crypto Hunters Special AMA Copy Trade',
    titleEn: 'Bybit × Crypto Hunters Copy Trade Special AMA',
    partner: 'Bybit',
    dateLabel: 'Special AMA',
    posterUrl: '/assets/posters/bybit_copytrade.jpg',
    linkUrl: 'https://t.me/CHVerse_Trading/10720',
    highlight: '$50 USDT',
  },
  {
    id: 'poster-tokocrypto',
    titleId: 'Official AMA Crypto Hunters × Tokocrypto ($100 TKO)',
    titleEn: 'Official Crypto Hunters × Tokocrypto AMA ($100 TKO)',
    partner: 'Tokocrypto',
    dateLabel: 'AMA Series',
    posterUrl: '/assets/posters/tokocrypto_ama.jpg',
    linkUrl: 'https://t.me/CryptoHuntersAMA/334',
    highlight: '$100 TKO',
  },
  {
    id: 'poster-cuantalk',
    titleId: 'CuanTalk Live YouTube — Analisis Market Kripto',
    titleEn: 'CuanTalk YouTube Live — Crypto Market Analysis',
    partner: 'Crypto Cuanterus',
    dateLabel: '24 Agu 2022',
    posterUrl: '/assets/posters/cuantalk_yt.jpg',
    linkUrl: 'https://t.me/CryptoCUANTERUS/6788',
    highlight: 'YouTube Live',
  },
  {
    id: 'poster-vcgamers',
    titleId: 'AMA With Dev: VCGamers × Plena Wallet × CHVerse',
    titleEn: 'AMA With Dev: VCGamers × Plena Wallet × CHVerse',
    partner: 'VCGamers & Plena',
    dateLabel: '31 Jul 2023',
    posterUrl: '/assets/posters/vcgamers_plena.jpg',
    linkUrl: 'https://t.me/vcgamers_news/387',
    highlight: 'Web3 Partner',
  },
];

export const AUDIENCE_REACH_METRICS = [
  {
    id: 'yt-subs',
    value: '7.34K+',
    labelId: 'Subscriber YouTube @itsmefsw',
    labelEn: 'YouTube @itsmefsw Subscribers',
    detailId: '972 video edukasi, review, & live stream',
    detailEn: '972 published videos, reviews & streams',
  },
  {
    id: 'lbank-events',
    value: '45+',
    labelId: 'Total Sesi AMA & Live Exchange',
    labelEn: 'Total Exchange AMAs & Live Sessions',
    detailId: '35+ LBank · 6+ Tokenomy · Binance · Bybit',
    detailEn: '35+ LBank · 6+ Tokenomy · Binance · Bybit',
  },
  {
    id: 'chverse-hub',
    value: '30+',
    labelId: 'Partner Proyek Web3 & Exchange',
    labelEn: 'Web3 & Exchange Project Partners',
    detailId: '13 exchange resmi & puluhan kolaborasi token',
    detailEn: '13 official exchanges & token ecosystems',
  },
  {
    id: 'creator-channels',
    value: '6 Kanal',
    labelId: 'Jaringan Media Lintas Platform',
    labelEn: 'Cross-Platform Media Footprint',
    detailId: 'YouTube · TikTok · X · IG · FB · Telegram',
    detailEn: 'YouTube · TikTok · X · IG · FB · Telegram',
  },
];

export interface GrowthPoint {
  period: string;
  monthlyReach: number;
  communityMembers: number;
  cumulativeEvents: number;
}

export const GROWTH_CHART_DATA: GrowthPoint[] = [
  { period: '2019', monthlyReach: 14000, communityMembers: 1200, cumulativeEvents: 6 },
  { period: '2020', monthlyReach: 42000, communityMembers: 3800, cumulativeEvents: 15 },
  { period: '2021', monthlyReach: 78000, communityMembers: 6900, cumulativeEvents: 27 },
  { period: '2022', monthlyReach: 112000, communityMembers: 9600, cumulativeEvents: 44 },
  { period: '2023', monthlyReach: 148000, communityMembers: 12400, cumulativeEvents: 62 },
  { period: '2024', monthlyReach: 175000, communityMembers: 14100, cumulativeEvents: 71 },
  { period: '2025', monthlyReach: 210000, communityMembers: 15800, cumulativeEvents: 78 },
  { period: '2026', monthlyReach: 245000, communityMembers: 17500, cumulativeEvents: 85 },
];

export interface TradingCaseStudy {
  id: string;
  tag: string;
  metric: string;
  titleId: string;
  titleEn: string;
  summaryId: string;
  summaryEn: string;
  referenceUrl: string;
}

export const TRADING_CASE_STUDIES: TradingCaseStudy[] = [
  {
    id: 'cs-tokenomy',
    tag: 'Tokenomy Terbukti Cuan Ep. 1',
    metric: '+35% / 3 Hari',
    titleId: 'Eksekusi Live Trading Terbuka Berbasis Price Action',
    titleEn: 'Transparent Live Trading Execution via Price Action',
    summaryId:
      'Dipublikasikan resmi bersama Tokenomy: pemetaan zona likuiditas dan konfirmasi breakout menghasilkan +35% dalam 3 hari sesi live.',
    summaryEn:
      'Published officially with Tokenomy: mapping liquidity zones and breakout structure delivered +35% in a 3-day live challenge.',
    referenceUrl: 'https://t.me/tokenomyinfo/911',
  },
  {
    id: 'cs-academy33',
    tag: 'Tokenomy Academy 33',
    metric: '$1,500 / Bln',
    titleId: 'Pemulihan Drawdown & Konsistensi Manajemen Risiko',
    titleEn: 'Drawdown Recovery & Consistent Risk Management',
    summaryId:
      'Studi kasus perjalanan dari kerugian awal $1.000 menuju ritme profit konsisten $1.500/bulan melalui position sizing dan disiplin invalidasi.',
    summaryEn:
      'Case study of recovering from an early $1,000 drawdown to consistent $1,500/month execution through strict sizing and invalidation.',
    referenceUrl: 'https://t.me/tokenomyinfo/943',
  },
  {
    id: 'cs-multi-exchange',
    tag: 'Binance Live · OKX · Bybit',
    metric: '13 Exchange',
    titleId: 'Playbook Spot & Derivatif Lintas Bursa Global',
    titleEn: 'Cross-Exchange Spot & Derivatives Playbook',
    summaryId:
      'Kombinasi analisis tren HTF, narasi tokenomics Web3, serta kontrol leverage konservatif yang diajarkan dalam #TradingClassOKExID & Binance Live.',
    summaryEn:
      'Combining HTF trend bias, Web3 tokenomics catalysts, and conservative leverage taught live on #TradingClassOKExID & Binance Live.',
    referenceUrl: 'https://t.me/CHVerse_Trading/3959',
  },
];

export interface KolServiceItem {
  id: string;
  titleId: string;
  titleEn: string;
  format: string;
  descId: string;
  descEn: string;
  topicValue: string;
}

export const KOL_SERVICES: KolServiceItem[] = [
  {
    id: 'srv-ama',
    titleId: 'Voice & Text AMA Hosting',
    titleEn: 'Voice & Text AMA Hosting',
    format: 'CHVerse Telegram · X Spaces',
    descId: 'Moderasi interaktif ID/EN bersama tim proyek atau exchange disertai rekap komunitas.',
    descEn: 'Interactive ID/EN moderation for Web3 teams and exchanges with full community recap.',
    topicValue: 'AMA Hosting & Community Building',
  },
  {
    id: 'srv-video',
    titleId: 'Video Review YouTube & TikTok',
    titleEn: 'YouTube & TikTok Video Review',
    format: '@itsmefsw (7.34K+ Subs)',
    descId: 'Ulasan mendalam exchange, fitur trading, atau ekosistem token dalam format panjang & short.',
    descEn: 'In-depth exchange walkthroughs, feature reviews, and short-form social reels.',
    topicValue: 'Content Creator & YouTube Review',
  },
  {
    id: 'srv-live',
    titleId: 'Live Trading & Market Class',
    titleEn: 'Live Trading & Market Class',
    format: 'Binance Live · Zoom · IG Live',
    descId: 'Sesi edukasi analisis teknikal, copy trade, dan demo produk langsung untuk trader ritel.',
    descEn: 'Live technical chart sessions, copy trading clinics, and hands-on product onboarding.',
    topicValue: 'Trading & Exchange Partnership',
  },
  {
    id: 'srv-bd',
    titleId: 'Web3 BD & Ekspansi Pasar ID',
    titleEn: 'Web3 BD & Indonesia Market Expansion',
    format: 'CHVerse Agency Network',
    descId: 'Akuisisi mitra lokal, translasi materi, dan kampanye growth lintas komunitas Indonesia.',
    descEn: 'Local partner acquisition, bilingual localization, and Indonesian trader community growth.',
    topicValue: 'Trading & Exchange Partnership',
  },
];

export interface PartnerEndorsement {
  id: string;
  organization: string;
  logoId: string;
  contextId: string;
  contextEn: string;
  quoteId: string;
  quoteEn: string;
  attribution: string;
  linkUrl: string;
}

export const PARTNER_ENDORSEMENTS: PartnerEndorsement[] = [
  {
    id: 'end-lbank',
    organization: 'LBank Exchange',
    logoId: 'lbank',
    contextId: '35+ Kolaborasi Event & Voice AMA',
    contextEn: '35+ Collaborative Events & Voice AMAs',
    quoteId:
      'Kolaborasi berkelanjutan lebih dari 35 sesi AMA dan kampanye listing bersama Ferry & CHVerse membantu memperluas literasi pengguna Indonesia terhadap aset digital baru di LBank.',
    quoteEn:
      'Across 35+ recurring AMA sessions and listing campaigns, Ferry and CHVerse consistently bridged new digital asset listings with active Indonesian traders on LBank.',
    attribution: 'LBank × CHVerse Partnership Record (2022–Sekarang)',
    linkUrl: 'https://t.me/CHVerse/2464',
  },
  {
    id: 'end-tokenomy',
    organization: 'Tokenomy',
    logoId: 'tokenomy',
    contextId: 'Terbukti Cuan Ep. 1 & Academy 33',
    contextEn: 'Terbukti Cuan Ep. 1 & Academy 33',
    quoteId:
      'Pada debut segmen Terbukti Cuan dan seri Academy 33, Ferry membuktikan eksekusi live trading (+35% dalam 3 hari) sekaligus membagikan kisah disiplin trading kepada pengguna Tokenomy.',
    quoteEn:
      'Featured across Tokenomy’s inaugural Terbukti Cuan (+35% in 3 days) and Academy 33 series, demonstrating live market execution and practical risk discipline.',
    attribution: 'Tokenomy Official Webinar & Academy Highlight',
    linkUrl: 'https://t.me/tokenomyinfo/911',
  },
  {
    id: 'end-okex',
    organization: 'OKX (ex-OKEx Indonesia)',
    logoId: 'okx',
    contextId: '#TradingClassOKExID Live Coach',
    contextEn: '#TradingClassOKExID Live Coach',
    quoteId:
      'Dipercaya sebagai Trading Coach resmi pada rangkaian Zoom Live Session #TradingClassOKExID, memandu peserta membaca struktur market dan mengeksekusi trade secara real-time.',
    quoteEn:
      'Invited as an official Trading Coach for #TradingClassOKExID Live Zoom Sessions, guiding participants through real-time market structure and trade execution.',
    attribution: 'OKEx ID × Crypto Hunters Live Class',
    linkUrl: 'https://t.me/CHVerse_Trading/3959',
  },
  {
    id: 'end-reku',
    organization: 'Reku × Bappebti',
    logoId: 'reku',
    contextId: 'Bulan Literasi Kripto Roadshow',
    contextEn: 'Bappebti Crypto Literacy Month',
    quoteId:
      'Terpilih sebagai mitra komunitas resmi dalam Reku Live AMA Roadshow mendukung agenda Bulan Literasi Kripto Bappebti untuk edukasi investasi yang aman di Indonesia.',
    quoteEn:
      'Selected as an official community partner for Reku’s Live AMA Roadshow supporting Bappebti’s Crypto Literacy Month for safer retail education.',
    attribution: 'Reku Live AMA Roadshow Official Partner',
    linkUrl: 'https://t.me/Reku_id/832138',
  },
];


