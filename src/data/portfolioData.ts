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

export type EventCategory = 'ama' | 'trabar' | 'chverse_event' | 'cooperation';

export interface CorporateExperience {
  id: string;
  company: string;
  logoKey:
    | 'chverse'
    | 'lbank'
    | 'bingx'
    | 'mexc'
    | 'bydfi'
    | 'bullets'
    | 'bybit'
    | 'cfund'
    | 'bitget'
    | 'mediakrypto'
    | 'visionet'
    | 'bei'
    | 'telkom';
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
  category: EventCategory;
  sortDate: string;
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
  brandIconPackUrl: 'https://drive.google.com/file/d/1qVRJ_YWuuRDe10lytG9YV6-0cm4RC_cB/view?usp=drivesdk',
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
      '35+ event kolaborasi AMA, kampanye trading & promosi listing bersama LBank (25+ tur AMA komunitas Indonesia)',
      'Voice AMA LBank Exchange × CHVerse (Juli 2023), Strategic Partnership & seri TRABAS 16 Episode',
    ],
    highlightsEn: [
      '35+ collaborative AMA events, trading campaigns & listing promotions with LBank (25+ Indonesian community AMA tours)',
      'LBank Exchange × CHVerse Voice AMA (July 2023), Strategic Partnership & 16-Episode TRABAS live series',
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
    id: 'bingx',
    name: 'BingX',
    listedAs: 'BingX Exchange',
    region: 'Global',
    tier: 'Social Copy & Derivatives Exchange',
    sourceTag: 'LinkedIn Role',
    eventBadgeId: 'Community Builder & Project Partner',
    eventBadgeEn: 'Community Builder & Project Partner',
    roleId: 'Community Builder & Project Partner',
    roleEn: 'Community Builder & Project Partner',
    summaryId:
      'Membangun komunitas trader lokal, mengoordinasikan kampanye proyek serta peluncuran token di ekosistem BingX bersama jaringan CHVerse.',
    summaryEn:
      'Built Indonesian trading community momentum and coordinated project partnerships and token launch campaigns on BingX.',
    highlightsId: [
      'Community Builder & Project Partner resmi untuk pertumbuhan trader Indonesia',
      'Kampanye edukasi copy trading, launchpool, dan eksposur listing proyek Web3',
    ],
    highlightsEn: [
      'Official Community Builder & Project Partner for Indonesian market growth',
      'Coordinated copy-trading literacy, launchpool campaigns, and Web3 listing outreach',
    ],
    url: 'https://bingx.com',
  },
  {
    id: 'mexc',
    name: 'MEXC (MXC)',
    listedAs: 'MEXC (ex-MXC Exchange)',
    region: 'Global',
    tier: 'Global Altcoin & Spot Exchange',
    sourceTag: 'LinkedIn Role',
    eventBadgeId: 'Project Partner & AMA Expansion',
    eventBadgeEn: 'Project Partner & AMA Expansion',
    roleId: 'Project Partner, Community Promoter & AMA Market Expansion',
    roleEn: 'Project Partner, Community Promoter & AMA Market Expansion',
    summaryId:
      'Mitra proyek sejak era MXC hingga rebrand MEXC: menjalankan promosi komunitas, penyelenggaraan AMA, dan ekspansi pasar aset kripto di Indonesia.',
    summaryEn:
      'Long-standing partner from the MXC era through MEXC: driving community promotion, AMA coordination, and Indonesian market expansion.',
    highlightsId: [
      'Project Partner & Community Promoter sejak fase awal MXC Exchange',
      'Koordinasi AMA & ekspansi pasar proyek listing baru di ekosistem komunitas Indonesia',
    ],
    highlightsEn: [
      'Project Partner & Community Promoter since the early MXC Exchange era',
      'AMA coordination and market expansion campaigns for newly listed tokens in Indonesia',
    ],
    url: 'https://www.mexc.com',
  },
  {
    id: 'bydfi',
    name: 'BYDFi',
    listedAs: 'BYDFi (ex-Bityard)',
    region: 'Global',
    tier: 'Derivatives & Social Trading Exchange',
    sourceTag: 'LinkedIn & IG Live',
    eventBadgeId: 'Affiliate & Live Trading Educator',
    eventBadgeEn: 'Affiliate & Live Trading Educator',
    roleId: 'Affiliate Partner & Live Trading Educator',
    roleEn: 'Affiliate Partner & Live Trading Educator',
    summaryId:
      'Mitra afiliasi resmi sejak era Bityard hingga rebrand BYDFi, termasuk menjadi narasumber IG Live "Tips Cuan di Bityard bersama Ferry".',
    summaryEn:
      'Official affiliate partner from Bityard through its BYDFi rebrand, including hosting the IG Live trading clinic "Tips Cuan di Bityard bersama Ferry".',
    highlightsId: [
      'Affiliate Partner resmi dalam akuisisi trader aktif dan edukasi derivatif',
      'Narasumber IG Live resmi bersama Business Development Bityard Indonesia (Feb 2021)',
    ],
    highlightsEn: [
      'Official Affiliate Partner driving trader onboarding and derivatives literacy',
      'Featured guest on official Bityard Indonesia IG Live session (Feb 2021)',
    ],
    url: 'https://www.bydfi.com',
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
  {
    id: 'bitrue',
    name: 'Bitrue',
    listedAs: 'Bitrue Exchange',
    region: 'Global',
    tier: 'Global Altcoin & Staking Exchange',
    sourceTag: 'CHVerse AMA Partner',
    eventBadgeId: 'Official AMA Bitrue Exchange',
    eventBadgeEn: 'Official Bitrue Exchange AMA',
    roleId: 'Exchange Ecosystem & AMA Partner',
    roleEn: 'Exchange Ecosystem & AMA Partner',
    summaryId:
      'Kemitraan komunitas resmi bersama Bitrue Exchange meliputi penyelenggaraan AMA resmi dan pengenalan produk investasi aset digital.',
    summaryEn:
      'Official community partnership with Bitrue Exchange including Telegram AMAs and altcoin/staking product literacy.',
    highlightsId: [
      'Official AMA Crypto Hunters × Bitrue Exchange bersama tim promosi Bitrue (Sep 2022)',
      'Edukasi aset digital dan program kampanye pengguna baru melalui CHVerse',
    ],
    highlightsEn: [
      'Hosted Official Crypto Hunters × Bitrue Exchange AMA (Sep 2022)',
      'Digital asset education and onboarding campaigns across CHVerse channels',
    ],
    url: 'https://www.bitrue.com',
  },
  {
    id: 'bkex',
    name: 'BKEX',
    listedAs: 'BKEX Exchange',
    region: 'Global',
    tier: 'Global Spot & Altcoin Exchange',
    sourceTag: 't.me/CHVerse',
    eventBadgeId: 'Official AMA BKEX Global',
    eventBadgeEn: 'Official BKEX Global AMA',
    roleId: 'CHVerse Exchange AMA Partner',
    roleEn: 'CHVerse Exchange AMA Partner',
    summaryId:
      'Kolaborasi resmi penyelenggaraan sesi Ask Me Anything antara BKEX Global dan komunitas Crypto Hunters (CHVerse) pada Agustus 2022.',
    summaryEn:
      'Official Ask Me Anything collaboration between BKEX Global Exchange and the Crypto Hunters (CHVerse) community in August 2022.',
    highlightsId: [
      'Menyelenggarakan Official AMA Crypto Hunters × BKEX Exchange (24 Agu 2022)',
      'Memperluas jangkauan komunitas trader ritel terhadap pasangan token global di BKEX',
    ],
    highlightsEn: [
      'Hosted Official Crypto Hunters × BKEX Exchange AMA (Aug 24, 2022)',
      'Connected BKEX global markets with Indonesian spot and altcoin traders',
    ],
    url: 'https://t.me/CHVerse/1778',
  },
  {
    id: 'moonxbt',
    name: 'MoonXBT',
    listedAs: 'MoonXBT Exchange',
    region: 'Global',
    tier: 'Social Derivatives Exchange',
    sourceTag: 't.me/CHVerse',
    eventBadgeId: 'AMA MoonXBT Indonesia ($100)',
    eventBadgeEn: 'MoonXBT Indonesia AMA ($100)',
    roleId: 'Derivatives Community & AMA Partner',
    roleEn: 'Derivatives Community & AMA Partner',
    summaryId:
      'Mitra komunitas untuk sesi edukasi dan AMA MoonXBT Indonesia (Juli 2021) memperkenalkan instrumen light-contract dengan hadiah $100 bonus trading.',
    summaryEn:
      'Community partner for MoonXBT Indonesia AMA (Jul 2021) introducing social light-contract trading with a $100 trading bonus pool.',
    highlightsId: [
      'Menyelenggarakan AMA resmi Crypto Hunters × @moonxbtindonesia (Jul 2021)',
      'Aktivasi trader derivatif ritel melalui kampanye bonus trading $100',
    ],
    highlightsEn: [
      'Co-hosted official Crypto Hunters × @moonxbtindonesia AMA (Jul 2021)',
      'Activated retail derivatives traders via a $100 trading bonus campaign',
    ],
    url: 'https://t.me/CHVerse/992',
  },
  {
    id: 'nobi',
    name: 'NOBI',
    listedAs: 'NOBI App (Honest Mining)',
    region: 'Indonesia',
    tier: 'Crypto Yield & Portfolio App',
    sourceTag: 't.me/CHVerse',
    eventBadgeId: 'Official AMA NOBI Indonesia',
    eventBadgeEn: 'Official NOBI Indonesia AMA',
    roleId: 'Indonesian Ecosystem & AMA Partner',
    roleEn: 'Indonesian Ecosystem & AMA Partner',
    summaryId:
      'Kemitraan edukasi manajemen portofolio, crypto yield, dan staking lokal melalui penyelenggaraan AMA resmi Crypto Hunters × NOBI pada Maret 2022.',
    summaryEn:
      'Educational partnership covering crypto yield, staking, and automated strategy management via the official Crypto Hunters × NOBI AMA (Mar 2022).',
    highlightsId: [
      'Official AMA Crypto Hunters × Aplikasi NOBI Indonesia (24 Mar 2022)',
      'Edukasi crypto saving, strategi investasi pasif, dan keamanan platform lokal',
    ],
    highlightsEn: [
      'Hosted Official Crypto Hunters × NOBI Indonesia AMA (Mar 24, 2022)',
      'Educated Indonesian holders on crypto yield, staking, and risk tools',
    ],
    url: 'https://t.me/CHVerse/1573',
  },
  {
    id: 'brcdex',
    name: 'BRCDEX',
    listedAs: 'BRCDEX (BRC-20 DEX)',
    region: 'Global',
    tier: 'Bitcoin BRC-20 & Ordinals DEX',
    sourceTag: 't.me/CHVerse',
    eventBadgeId: 'Collab Giveaway & Whitelist',
    eventBadgeEn: 'Collab Giveaway & Whitelist',
    roleId: 'Web3 Ecosystem & Launchpad Partner',
    roleEn: 'Web3 Ecosystem & Launchpad Partner',
    summaryId:
      'Kolaborasi resmi @CHVerse × @BRCDEX dalam peluncuran AMM, Swap, dan Launchpad ekosistem Bitcoin BRC-20 & Ordinals beserta 10 Whitelist Giveaway.',
    summaryEn:
      'Official collaboration between @CHVerse and @BRCDEX promoting BRC-20 AMM, Swap, and Launchpad infrastructure alongside a 10 Whitelist Giveaway.',
    highlightsId: [
      'Kolaborasi resmi @CHVerse × @BRCDEX Giveaway (20 Jun 2023)',
      'Eksposur ekosistem Bitcoin Ordinals & BRC-20 bagi komunitas trader Indonesia',
    ],
    highlightsEn: [
      'Official @CHVerse × @BRCDEX Collaboration Giveaway (Jun 20, 2023)',
      'Introduced BRC-20 & Bitcoin Ordinals infrastructure to Indonesian traders',
    ],
    url: 'https://t.me/CHVerse/2394',
  },
  {
    id: 'aevo',
    name: 'Aevo',
    listedAs: 'Aevo (Decentralized Perps & Options)',
    region: 'Global',
    tier: 'Decentralized Derivatives & L2 DEX',
    sourceTag: 't.me/CHVerse',
    eventBadgeId: 'Pre-Launch & Perps Coverage',
    eventBadgeEn: 'Pre-Launch & Perps Coverage',
    roleId: 'DEX Derivatives Trader & Ecosystem Promoter',
    roleEn: 'DEX Derivatives Trader & Ecosystem Promoter',
    summaryId:
      'Perdagangan instrumen perpetual serta liputan ekosistem decentralized options & pre-launch futures Aevo untuk komunitas trader CHVerse.',
    summaryEn:
      'Decentralized perpetuals trading and CHVerse coverage spanning Aevo’s L2 order-book options, pre-launch futures, and airdrop ecosystem.',
    highlightsId: [
      'Riset & publikasi peluang perdagangan pre-launch token dan perps terdesentralisasi di Aevo',
      'Integrasi ke dalam direktori mitra ekosistem Web3 & DeFi CHVerse',
    ],
    highlightsEn: [
      'Published research and derivatives setups on Aevo pre-launch and perpetual markets',
      'Featured exchange partner across CHVerse DeFi & derivatives trader channels',
    ],
    url: 'https://www.aevo.xyz',
  },
];

export const EXCHANGE_EVENTS: ExchangeEventItem[] = (
  [
    // 2024 — TRABAS Series, LBank X Space & CHVerse Partnerships
    {
      id: 'evt-trabas-16',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2024-02-27',
      dateLabel: '27 Feb 2024',
      titleId: 'TRABAS (Trading Bareng Santuy) Eps. 16: Siap Untuk Halving Bitcoin?',
      titleEn: 'TRABAS (Live Trading Together) Ep. 16: Bitcoin Halving Readiness',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAS Ep.16',
      posterUrl: '/assets/posters/trabas_16.jpg',
      summaryId:
        'Sesi live trading bareng LBank Indonesia membahas strategi portofolio, momentum pasar, dan antisipasi volatilitas menjelang Halving Bitcoin 2024.',
      summaryEn:
        'Live community trading session with LBank Indonesia preparing portfolios and momentum setups ahead of the 2024 Bitcoin Halving.',
      url: 'https://t.me/CHVerse/4493',
    },
    {
      id: 'evt-coop-blastlaunch',
      exchangeId: 'chverse',
      exchangeName: 'Blast Launch × CHVerse',
      category: 'cooperation',
      sortDate: '2024-02-19',
      dateLabel: '19 Feb 2024',
      titleId: 'Kemitraan Resmi & 100 USDT Giveaway: CHVerse × Blast Launch',
      titleEn: 'Official Partnership & 100 USDT Giveaway: CHVerse × Blast Launch',
      format: 'Ecosystem Partnership · 100 USDT Pool',
      highlightMetric: '100 USDT',
      posterUrl: '/assets/posters/chv_4172.jpg',
      summaryId:
        'Kolaborasi kemitraan resmi ekosistem Blast Launch bersama CHVerse Channel disertai pembagian reward 100 USDT untuk anggota aktif.',
      summaryEn:
        'Official ecosystem partnership between Blast Launch and CHVerse paired with a 100 USDT celebration giveaway.',
      url: 'https://t.me/CHVerse/4172',
    },
    {
      id: 'evt-trabas-15',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2024-01-23',
      dateLabel: '23 Jan 2024',
      titleId: 'TRABAS Eps. 15: Halving Bitcoin 2024, Akankah Crypto Bullish?',
      titleEn: 'TRABAS Ep. 15: Bitcoin Halving 2024 — Bullish Catalyst Outlook',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAS Ep.15',
      posterUrl: '/assets/posters/trabas_15.jpg',
      summaryId:
        'Pembahasan teknikal siklus halving, rotasi likuiditas altcoin, serta live chart setup bersama trader komunitas LBank Indonesia.',
      summaryEn:
        'Technical halving cycle breakdown, altcoin rotation analysis, and live chart execution with LBank Indonesia traders.',
      url: 'https://t.me/CHVerse/3424',
    },
    {
      id: 'evt-ama-lbank-dynasty',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Dynasty Coin ($DNY)',
      category: 'ama',
      sortDate: '2024-01-07',
      dateLabel: '7 Jan 2024',
      titleId: 'X Space AMA LBank Indonesia × Dynasty Coin ($DNY)',
      titleEn: 'LBank Indonesia × Dynasty Coin ($DNY) X Space AMA',
      format: 'X Space AMA · 200 $DNY (~$200 Pool)',
      highlightMetric: '200 $DNY',
      posterUrl: '/assets/posters/lbank_ama_dynasty.jpg',
      summaryId:
        'Sesi X Space AMA resmi LBank Indonesia menghadirkan Mr. Anno (Dynasty Coin) membahas utilitas token dan peluang komunitas bersama trader Indonesia.',
      summaryEn:
        'Official LBank Indonesia X Space AMA featuring Dynasty Coin ($DNY) with 200 $DNY community rewards.',
      url: 'https://t.me/CHVerse/3353',
    },
    {
      id: 'evt-trabas-14',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2024-01-04',
      dateLabel: '4 Jan 2024',
      titleId: 'TRABAS Eps. 14: Outlook Crypto 2024 — Bull atau Bear?',
      titleEn: 'TRABAS Ep. 14: 2024 Crypto Market Outlook — Bull or Bear?',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAS Ep.14',
      posterUrl: '/assets/posters/trabas_14.jpg',
      summaryId:
        'Sesi pembuka tahun 2024 bersama LBank Indonesia memetakan skenario tren makro, level kunci BTC, dan peluang perdagangan awal tahun.',
      summaryEn:
        '2024 kickoff live trading session with LBank Indonesia mapping macro trend scenarios, key BTC levels, and early-year setups.',
      url: 'https://t.me/CHVerse/3334',
    },
    // 2023 — Q4 TRABAS, Full LBank Indonesia AMA Tour & Partnerships
    {
      id: 'evt-trabas-13',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-12-09',
      dateLabel: '9 Des 2023',
      titleId: 'TRABAS Eps. 13: Apakah Sudah Waktunya Beli Aset Crypto?',
      titleEn: 'TRABAS Ep. 13: Timing Crypto Accumulation & Entry Structure',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAS Ep.13',
      posterUrl: '/assets/posters/trabas_13.jpg',
      summaryId:
        'Mengulas zona akumulasi aset kripto, konfirmasi breakout, dan disiplin eksekusi langsung di sesi TRABAS bersama LBank Indonesia.',
      summaryEn:
        'Covered spot accumulation zones, breakout confirmation, and live trade execution on LBank Indonesia’s TRABAS Ep. 13.',
      url: 'https://t.me/CHVerse/3288',
    },
    {
      id: 'evt-trabas-12',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-11-28',
      dateLabel: '28 Nov 2023',
      titleId: 'TRABAS Eps. 12: Management Risk & Rewards dalam Trading',
      titleEn: 'TRABAS Ep. 12: Risk-to-Reward Discipline in Live Trading',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAS Ep.12',
      posterUrl: '/assets/posters/trabas_12.jpg',
      summaryId:
        'Klinik langsung penentuan stop-loss, rasio risk-reward, dan ukuran posisi agar trader ritel mampu menjaga konsistensi modal.',
      summaryEn:
        'Hands-on live trading clinic covering stop-loss placement, risk-reward ratios, and position sizing discipline.',
      url: 'https://t.me/CHVerse/3250',
    },
    {
      id: 'evt-trabar-11',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-11-21',
      dateLabel: '21 Nov 2023',
      titleId: 'TRADING BARENG Eps. 11: Apakah Sudah Masuk Bull Market?',
      titleEn: 'TRADING BARENG Ep. 11: Are We Entering a Bull Market?',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.11',
      posterUrl: '/assets/posters/trabar_11.jpg',
      summaryId:
        'Analisis struktur tren mingguan Bitcoin dan altcoin bersama pakar trading di komunitas LBank Indonesia.',
      summaryEn:
        'Weekly Bitcoin and altcoin market structure session hosted live with LBank Indonesia trading experts.',
      url: 'https://t.me/CHVerse/3210',
    },
    {
      id: 'evt-trabar-10',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-11-09',
      dateLabel: '9 Nov 2023',
      titleId: 'TRADING BARENG Eps. 10: Strategy Konsisten Profit & Outlook Bitcoin/Altcoin',
      titleEn: 'TRADING BARENG Ep. 10: Consistent Profit Strategy & BTC/Altcoin Outlook',
      format: 'Live Trading Bareng · LBank Indonesia × @Ucup_12',
      highlightMetric: 'TRABAR Ep.10',
      posterUrl: '/assets/posters/trabar_10.jpg',
      summaryId:
        'Sesi Live Trading Bareng edisi ke-10 di @LBank_Indonesian bersama @Ucup_12 (CM Crypto Traveler) membahas strategi profit konsisten serta pemetaan outlook Bitcoin & altcoin.',
      summaryEn:
        'Episode 10 of Live Trading Bareng at @LBank_Indonesian alongside @Ucup_12 (CM Crypto Traveler), breaking down consistent profit frameworks and BTC/altcoin outlooks.',
      url: 'https://t.me/LBankIndonesianNews/2879',
    },
    {
      id: 'evt-ama-sospawn',
      exchangeId: 'chverse',
      exchangeName: 'Sospawn × CHVerse',
      category: 'ama',
      sortDate: '2023-11-01',
      dateLabel: '1 Nov 2023',
      titleId: 'Official AMA Alert: CHVerse × Aplikasi Sospawn',
      titleEn: 'Official AMA: CHVerse × Sospawn Web3 Application',
      format: 'Community AMA · Telegram',
      highlightMetric: 'Project AMA',
      posterUrl: '/assets/posters/ama_sospawn.jpg',
      summaryId:
        'Sesi Ask Me Anything bersama narasumber Rialdi Sentoso membahas utilitas dan fitur penghubung ekosistem Web3 pada aplikasi Sospawn.',
      summaryEn:
        'Community AMA featuring speaker Rialdi Sentoso exploring Sospawn’s Web3 ecosystem connectivity tools.',
      url: 'https://t.me/CHVerse/3181',
    },
    {
      id: 'evt-trabar-09',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-28',
      dateLabel: '28 Okt 2023',
      titleId: 'TRADING BARENG Eps. 09: Tips Dasar & Strategi Trading Crypto',
      titleEn: 'TRADING BARENG Ep. 09: Core Crypto Trading Tips & Strategies',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.09',
      posterUrl: '/assets/posters/trabar_09.jpg',
      summaryId:
        'Pemaparan strategi eksekusi trading harian dan pengelolaan psikologi pasar pada sesi live Trading Bareng LBank Indonesia.',
      summaryEn:
        'Shared practical intraday trading strategies and market psychology frameworks during LBank Indonesia’s live session.',
      url: 'https://t.me/CHVerse/3157',
    },
    {
      id: 'evt-trabar-08',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-26',
      dateLabel: '26 Okt 2023',
      titleId: 'TRADING BARENG Eps. 08: Mengelola Risiko dalam Trading Crypto',
      titleEn: 'TRADING BARENG Ep. 08: Managing Risk in Crypto Trading',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.08',
      posterUrl: '/assets/posters/trabar_08.jpg',
      summaryId:
        'Edukasi manajemen risiko terstruktur dan mitigasi drawdown pada perdagangan spot serta futures.',
      summaryEn:
        'Structured risk management and drawdown control workshop across spot and futures markets.',
      url: 'https://t.me/CHVerse/3147',
    },
    {
      id: 'evt-trabar-07',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-22',
      dateLabel: '22 Okt 2023',
      titleId: 'TRADING BARENG Eps. 07: Memahami Grafik & Indikator Dasar',
      titleEn: 'TRADING BARENG Ep. 07: Reading Charts & Core Indicators',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.07',
      posterUrl: '/assets/posters/trabar_07.jpg',
      summaryId:
        'Panduan praktis membaca candlestick, level support/resistance, serta indikator momentum secara live.',
      summaryEn:
        'Hands-on walkthrough of candlestick structure, support/resistance mapping, and momentum indicators.',
      url: 'https://t.me/CHVerse/3134',
    },
    {
      id: 'evt-trabar-06',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-19',
      dateLabel: '19 Okt 2023',
      titleId: 'TRADING BARENG Eps. 06: Dasar-Dasar Trading Cryptocurrency',
      titleEn: 'TRADING BARENG Ep. 06: Cryptocurrency Trading Fundamentals',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.06',
      posterUrl: '/assets/posters/trabar_06.jpg',
      summaryId:
        'Sesi edukasi dasar order book, tipe order spot/futures, dan persiapan eksekusi untuk trader pemula.',
      summaryEn:
        'Foundational live session covering order books, spot/futures order types, and disciplined execution.',
      url: 'https://t.me/CHVerse/3118',
    },
    {
      id: 'evt-trabar-05',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-15',
      dateLabel: '15 Okt 2023',
      titleId: 'TRADING BARENG Eps. 05: Persiapan Halving Bitcoin 2024',
      titleEn: 'TRADING BARENG Ep. 05: Preparing for Bitcoin Halving 2024',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.05',
      posterUrl: '/assets/posters/trabar_05.jpg',
      summaryId:
        'Pemetaan siklus historis pra-halving dan strategi akumulasi bertahap bersama komunitas LBank Indonesia.',
      summaryEn:
        'Mapped historical pre-halving Bitcoin cycles and staged accumulation strategies with LBank Indonesia.',
      url: 'https://t.me/CHVerse/3092',
    },
    {
      id: 'evt-ama-aq',
      exchangeId: 'lbank',
      exchangeName: 'LBank × A&Q Community',
      category: 'ama',
      sortDate: '2023-10-10',
      dateLabel: '10 Okt 2023',
      titleId: 'AMA A&Q Community × LBank Indonesia (Ferry Surya — BD LBank)',
      titleEn: 'A&Q Community × LBank Indonesia Official AMA',
      format: 'Telegram AMA · $50 USDT',
      highlightMetric: '$50 USDT · BD LBank',
      posterUrl: '/assets/posters/lbank_ama_aq.jpg',
      summaryId:
        'Hadir mewakili LBank Indonesia sebagai Business Development untuk edukasi produk Copy Trading, Launchpad, dan fitur keamanan LBank.',
      summaryEn:
        'Represented LBank Indonesia as Business Development covering Copy Trading, Launchpad, and platform security.',
      url: 'https://t.me/CHVerse/3055',
    },
    {
      id: 'evt-trabar-04',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-08',
      dateLabel: '8–12 Okt 2023',
      titleId: 'TRADING BARENG Eps. 04: Outlook Bitcoin & Altcoin Live',
      titleEn: 'TRADING BARENG Ep. 04: Live Bitcoin & Altcoin Outlook',
      format: 'Live Trading Bareng · LBank Indonesia',
      highlightMetric: 'TRABAR Ep.04',
      posterUrl: '/assets/posters/trabar_04.jpg',
      summaryId:
        'Sesi analisis outlook BTC dan altcoin potensial bersama narasumber trading di Telegram resmi LBank Indonesia.',
      summaryEn:
        'Live Bitcoin and altcoin outlook breakdown hosted at the official LBank Indonesia Telegram community.',
      url: 'https://t.me/CHVerse/3051',
    },
    {
      id: 'evt-ama-cuanairdrop',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Cuan Airdrop',
      category: 'ama',
      sortDate: '2023-10-06',
      dateLabel: '6 Okt 2023',
      titleId: 'AMA Series #11: Cuan Airdrop × LBank Indonesia',
      titleEn: 'AMA Series #11: Cuan Airdrop × LBank Indonesia',
      format: 'Live AMA · LBank Indonesia',
      highlightMetric: 'AMA #11 · BD LBank',
      posterUrl: '/assets/posters/lbank_ama_cuanairdrop.jpg',
      summaryId:
        'Mengupas tuntas fitur LBank Exchange, Copy Trading, dan program Launchpad bersama Ferry Surya (BD LBank Indonesia).',
      summaryEn:
        'Deep dive into LBank Exchange features, Copy Trading, and Launchpad opportunities with Ferry Surya (BD LBank ID).',
      url: 'https://t.me/CHVerse/3043',
    },
    {
      id: 'evt-ama-lbank-chverse',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CHVerse Community',
      category: 'ama',
      sortDate: '2023-10-05',
      dateLabel: '5 Okt 2023',
      titleId: 'AMA CHVerse Community (@CHVerse_Chat) × LBank Indonesia',
      titleEn: 'CHVerse Community (@CHVerse_Chat) × LBank Indonesia AMA',
      format: 'Telegram AMA · $50 USDT',
      highlightMetric: '$50 USDT',
      posterUrl: '/assets/posters/lbank_ama_chverse.jpg',
      summaryId:
        'Sesi AMA resmi antara CHVerse Community dan LBank Indonesia membahas peluang listing token, event komunitas, serta fitur futures LBank.',
      summaryEn:
        'Official AMA between CHVerse Community and LBank Indonesia covering token listings, events, and futures tools.',
      url: 'https://t.me/CHVerse/3036',
    },
    {
      id: 'evt-ama-lbank-lambe',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Lambe Crypto',
      category: 'ama',
      sortDate: '2023-10-04',
      dateLabel: '4 Okt 2023',
      titleId: 'AMA Lambe Crypto (@LambeKripto_Chat) × LBank Indonesia',
      titleEn: 'Lambe Crypto (@LambeKripto_Chat) × LBank Indonesia AMA',
      format: 'Telegram AMA · 50 USDT',
      highlightMetric: '50 USDT',
      posterUrl: '/assets/posters/lbank_ama_lambe.jpg',
      summaryId:
        'Representasi LBank Indonesia bersama komunitas Lambe Crypto memperkenalkan keunggulan keamanan serta program referral bagi trader lokal.',
      summaryEn:
        'Represented LBank Indonesia at Lambe Crypto presenting security standards and trader referral programs.',
      url: 'https://t.me/CHVerse/3032',
    },
    {
      id: 'evt-ama-lbank-futurecrypto',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Future Crypto ID',
      category: 'ama',
      sortDate: '2023-10-03',
      dateLabel: '3 Okt 2023',
      titleId: 'AMA Future Crypto Indonesia × LBank Indonesia',
      titleEn: 'Future Crypto Indonesia × LBank Indonesia AMA',
      format: 'Telegram Live AMA · $50 USDT',
      highlightMetric: '$50 USDT',
      posterUrl: '/assets/posters/lbank_ama_futurecrypto.jpg',
      summaryId:
        'Menjadi pembicara LBank Indonesia di komunitas Future Crypto Indonesia membahas tren perdagangan kripto global dan program komunitas.',
      summaryEn:
        'Featured LBank Indonesia speaker at Future Crypto Indonesia covering global exchange liquidity and community programs.',
      url: 'https://t.me/CHVerse/3026',
    },
    {
      id: 'evt-ama-lbank-cryptosroomscalls2',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CryptosRoomsCalls',
      category: 'ama',
      sortDate: '2023-10-03',
      dateLabel: '3 Okt 2023',
      titleId: 'Obrolan Santai #2: CryptosRoomsCalls × LBank Indonesia (Ferry Surya)',
      titleEn: 'Obrolan Santai #2: CryptosRoomsCalls × LBank Indonesia',
      format: 'Voice Chat AMA · GA $50 USDT',
      highlightMetric: 'Sesi #2 · $50',
      posterUrl: '/assets/posters/lbank_ama_cryptosroomscalls2.jpg',
      summaryId:
        'Sesi lanjutan Obrolan Santai #2 bersama BD LBank Indonesia Ferry Surya membahas peluang airdrop dan pasar altcoin di LBank.',
      summaryEn:
        'Follow-up Voice Chat session #2 with BD LBank Indonesia Ferry Surya covering altcoin markets and airdrops.',
      url: 'https://t.me/LBankIndonesianNews/2574',
    },
    {
      id: 'evt-ama-lbank-cryptosrooms',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CryptoS Rooms',
      category: 'ama',
      sortDate: '2023-10-03',
      dateLabel: '3 Okt 2023',
      titleId: 'AMA CryptoS Rooms (@CryptoS_Rooms) × LBank Indonesia',
      titleEn: 'CryptoS Rooms (@CryptoS_Rooms) × LBank Indonesia AMA',
      format: 'Telegram AMA · $50 USDT',
      highlightMetric: '$50 USDT',
      posterUrl: '/assets/posters/lbank_ama_cryptosrooms.jpg',
      summaryId:
        'Memperkenalkan fitur perdagangan spot, derivatif, serta insentif pengguna baru LBank Exchange di grup CryptoS Rooms.',
      summaryEn:
        'Showcased LBank Exchange spot, derivatives, and onboarding incentives to the CryptoS Rooms community.',
      url: 'https://t.me/CHVerse/3029',
    },
    {
      id: 'evt-trabar-03',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-10-01',
      dateLabel: '1 Okt 2023',
      titleId: 'TRADING BARENG Eps. 03: Live Trading LBank Indonesia × Natasukma (Ride The Trend)',
      titleEn: 'TRADING BARENG Ep. 03: Live Trading LBank Indonesia × Natasukma (Ride The Trend)',
      format: 'Live Trading Bareng · @LBank_Indonesian',
      highlightMetric: 'TRABAR Ep.03',
      posterUrl: '/assets/posters/trabar_03.jpg',
      summaryId:
        'Live Trading Bareng edisi ke-3 di @LBank_Indonesian bersama Natasukma (Founder Ride The Trend) membahas analisis outlook Bitcoin, altcoin, serta eksekusi mengikuti tren pasar.',
      summaryEn:
        'Episode 3 of Live Trading Bareng on @LBank_Indonesian featuring Natasukma (Founder of Ride The Trend) covering Bitcoin/altcoin outlooks and trend-following execution.',
      url: 'https://t.me/CHVerse_Trading/11120',
    },
    {
      id: 'evt-ama-lbank-mads',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Mad’s Crypto Corner',
      category: 'ama',
      sortDate: '2023-09-30',
      dateLabel: '30 Sep 2023',
      titleId: 'Mad’s Crypto Corner #AMArathon X Space × LBank Indonesia (Ferry Surya)',
      titleEn: 'Mad’s Crypto Corner #AMArathon X Space × LBank Indonesia',
      format: 'Twitter/X Space · Host: Rian Ardiana',
      highlightMetric: '$50 USDT · X Space',
      posterUrl: '/assets/posters/lbank_ama_mads.jpg',
      summaryId:
        'Bintang tamu tunggal mewakili BD LBank Indonesia pada Twitter Space #AMArathon bersama Mad’s Crypto Corner dengan total hadiah $50 USDT.',
      summaryEn:
        'Featured BD of LBank Indonesia guest on Mad’s Crypto Corner #AMArathon Twitter Space with $50 USDT giveaway.',
      url: 'https://t.me/LBankIndonesianNews/2560',
    },
    {
      id: 'evt-ama-lbank-drcrypto',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Dr Crypto Podcast',
      category: 'ama',
      sortDate: '2023-09-29',
      dateLabel: '29 Sep 2023',
      titleId: 'Dr Crypto Podcast X Space AMA × LBank Indonesia',
      titleEn: 'Dr Crypto Podcast X Space AMA × LBank Indonesia',
      format: 'X Space AMA · Guests: Ferry & Nia Shabira',
      highlightMetric: '$50 · X Space',
      posterUrl: '/assets/posters/lbank_ama_drcrypto.jpg',
      summaryId:
        'Narasumber X Space AMA bersama Nia Shabira mewakili LBank Indonesia di kanal Dr Crypto Podcast mengulas peta jalan ekspansi LBank di Indonesia.',
      summaryEn:
        'Featured X Space AMA guest alongside Nia Shabira discussing LBank Indonesia’s growth roadmap.',
      url: 'https://t.me/CHVerse/2991',
    },
    {
      id: 'evt-ama-lbank-cmcommunity',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CMCommunity',
      category: 'ama',
      sortDate: '2023-09-29',
      dateLabel: '29 Sep 2023',
      titleId: 'Voice AMA CMCommunity × LBank Indonesia (Ferry Surya)',
      titleEn: 'CMCommunity × LBank Indonesia Voice AMA',
      format: 'Telegram Voice AMA · $50 USDT',
      highlightMetric: 'Voice AMA · $50',
      posterUrl: '/assets/posters/lbank_ama_cmcommunity.jpg',
      summaryId:
        'Sesi Voice AMA mewakili LBank Indonesia di CMCommunity memaparkan program kolaborasi komunitas dan perdagangan kontrak berjangka.',
      summaryEn:
        'Represented LBank Indonesia at CMCommunity Voice AMA covering community partnerships and futures trading.',
      url: 'https://t.me/CHVerse/2999',
    },
    {
      id: 'evt-coop-techyoung',
      exchangeId: 'chverse',
      exchangeName: 'Tech Young × CHVerse',
      category: 'cooperation',
      sortDate: '2023-09-27',
      dateLabel: '27 Sep 2023',
      titleId: 'Kemitraan Strategis CHVerse × Tech Young Blockchain Solutions',
      titleEn: 'CHVerse × Tech Young Strategic Blockchain Partnership',
      format: 'Strategic Partnership · Web3 Agency',
      highlightMetric: 'Partnership',
      posterUrl: '/assets/posters/coop_techyoung.jpg',
      summaryId:
        'Kolaborasi strategis antara CHVerse dan Tech Young dalam penyediaan solusi teknologi blockchain dan pertumbuhan komunitas startup Web3.',
      summaryEn:
        'Strategic partnership with Tech Young delivering blockchain technology outreach and Web3 startup growth.',
      url: 'https://t.me/CHVerse/2989',
    },
    {
      id: 'evt-ama-lbank-autosultan',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Auto Sultan Capital',
      category: 'ama',
      sortDate: '2023-09-27',
      dateLabel: '27 Sep 2023',
      titleId: 'AMA Auto Sultan Capital (@airdropasc) × LBank Indonesia',
      titleEn: 'Auto Sultan Capital × LBank Indonesia Official AMA',
      format: 'Telegram AMA · Host: Hanip · 50 USDT',
      highlightMetric: '50 USDT · BD LBank',
      posterUrl: '/assets/posters/chv_2986.jpg',
      summaryId:
        'Hadir sebagai Ferry - BD LBank bersama komunitas Auto Sultan Capital membahas ekosistem listing token unggulan dan hadiah 50 USDT.',
      summaryEn:
        'Featured as Ferry - BD LBank at Auto Sultan Capital discussing curated token listings and a 50 USDT pool.',
      url: 'https://t.me/CHVerse/2986',
    },
    {
      id: 'evt-trabar-mening',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-09-24',
      dateLabel: '24 Sep 2023',
      titleId: 'TRADING BARENG Eps. 02: Live Trading LBank Indonesia × Master Mening (CETC)',
      titleEn: 'TRADING BARENG Ep. 02: Live Trading LBank Indonesia × Master Mening (CETC)',
      format: 'Live Trading Bareng · @LBank_Indonesian',
      highlightMetric: 'TRABAR Ep.02',
      posterUrl: '/assets/posters/trabar_02.jpg',
      summaryId:
        'Episode ke-2 Live Trading Bareng di @LBank_Indonesian membahas outlook pasar kripto dan setup perdagangan langsung bersama Master Mening (Founder Crypto Everytime Community).',
      summaryEn:
        'Episode 2 of interactive live trading and crypto market outlook alongside Master Mening (Founder of Crypto Everytime Community).',
      url: 'https://t.me/LBankIndonesianNews/2494',
    },
    {
      id: 'evt-ama-lbank-4tune',
      exchangeId: 'lbank',
      exchangeName: 'LBank × 4Tune Crypto ID',
      category: 'ama',
      sortDate: '2023-09-23',
      dateLabel: '23 Sep 2023',
      titleId: 'AMA Series “4You”: 4Tune Crypto Indonesia × LBank Indonesia (Ferry Surya W)',
      titleEn: '4Tune Crypto Indonesia “4You” × LBank Indonesia AMA Series',
      format: 'Telegram AMA · Security Topic · Prize $50',
      highlightMetric: 'Prize $50 · BD LBank',
      posterUrl: '/assets/posters/chv_2955.jpg',
      summaryId:
        'Menjadi narasumber utama seri AMA "4You" di @FourTuneCryptoID membedah isu keamanan aset di bursa kripto bersama BD LBank Indonesia.',
      summaryEn:
        'Solo guest speaker on 4Tune Crypto Indonesia’s "4You" AMA series addressing exchange security and user protection.',
      url: 'https://t.me/CHVerse/2955',
    },
    {
      id: 'evt-ama-lbank-cryptonewsforum',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CryptoNewsForum',
      category: 'ama',
      sortDate: '2023-09-22',
      dateLabel: '22 Sep 2023',
      titleId: 'Live AMA CryptoNewsForum × LBank Indonesia (Ferry Surya)',
      titleEn: 'CryptoNewsForum × LBank Indonesia Live AMA',
      format: 'Telegram Live AMA · $50 USDT',
      highlightMetric: '$50 USDT',
      posterUrl: '/assets/posters/lbank_ama_cryptonewsforum.jpg',
      summaryId:
        'Menjadi pembicara BD LBank Indonesia pada sesi Live AMA bersama CryptoNewsForum menjawab pertanyaan komunitas seputar produk dan kampanye LBank.',
      summaryEn:
        'LBank Indonesia BD speaker on CryptoNewsForum’s Live AMA answering community questions on products and rewards.',
      url: 'https://t.me/CHVerse/2934',
    },
    {
      id: 'evt-ama-lbank-hiddengems',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Hidden Gems Capital',
      category: 'ama',
      sortDate: '2023-09-21',
      dateLabel: '21 Sep 2023',
      titleId: 'Hidden Gems Capital #AMA15 × LBank Indonesia (Ferry Surya W.)',
      titleEn: 'Hidden Gems Capital #AMA15 × LBank Indonesia',
      format: 'Telegram Voice/Text AMA · $50 USDT',
      highlightMetric: '#AMA15 · $50',
      posterUrl: '/assets/posters/lbank_ama_hiddengems.jpg',
      summaryId:
        'Hadir sebagai Speaker mewakili BD LBank Indonesia pada seri #AMA15 bersama Hidden Gems Capital membahas proyek permata dan likuiditas bursa.',
      summaryEn:
        'Featured LBank BD speaker for Hidden Gems Capital #AMA15 covering early-stage token discovery and liquidity.',
      url: 'https://t.me/LBankIndonesianNews/2466',
    },
    {
      id: 'evt-ama-lbank-cryptosroomscalls',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CryptosRoomsCalls',
      category: 'ama',
      sortDate: '2023-09-19',
      dateLabel: '19 Sep 2023',
      titleId: 'Obrolan Santai #1: CryptosRoomsCalls × LBank Indonesia (Ferry Surya)',
      titleEn: 'Obrolan Santai #1: CryptosRoomsCalls × LBank Indonesia',
      format: 'Voice Chat AMA · GA $50 USDT',
      highlightMetric: 'Sesi #1 · $50',
      posterUrl: '/assets/posters/lbank_ama_cryptosroomscalls.jpg',
      summaryId:
        'Diskusi santai perdana antara CryptosRoomsCalls dan BD LBank Indonesia Ferry Surya membahas fitur unggulan dan giveaway $50.',
      summaryEn:
        'Inaugural casual Voice Chat AMA connecting CryptosRoomsCalls members with BD LBank Indonesia Ferry Surya.',
      url: 'https://t.me/LBankIndonesianNews/2429',
    },
    {
      id: 'evt-ama-lbank-evolution',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Evolution Trading',
      category: 'ama',
      sortDate: '2023-09-18',
      dateLabel: '18 Sep 2023',
      titleId: 'AMA Evolution Trading × LBank Indonesia (Host: Ferry Surya Windy)',
      titleEn: 'Evolution Trading × LBank Indonesia AMA (Host: Ferry Surya Windy)',
      format: 'Telegram AMA · Pool $50 USDT',
      highlightMetric: 'Host · $50 Pool',
      posterUrl: '/assets/posters/chv_2923.jpg',
      summaryId:
        'Bertindak sebagai Host BD LBank Indonesia mendampingi Kurnia Bijaksana (Founder Evolution Trading) serta Nia Shabira membahas strategi pasar dan LBank.',
      summaryEn:
        'Hosted the LBank Indonesia × Evolution Trading AMA alongside Kurnia Bijaksana and Nia Shabira with a $50 prize pool.',
      url: 'https://t.me/CHVerse/2923',
    },
    {
      id: 'evt-trabar-kurnia',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'trabar',
      sortDate: '2023-09-17',
      dateLabel: '17 Sep 2023',
      titleId: 'TRADING BARENG Eps. 01: Live Trading LBank Indonesia × Kurnia Bijaksana',
      titleEn: 'TRADING BARENG Ep. 01: Live Trading LBank Indonesia × Kurnia Bijaksana',
      format: 'Live Trading Bareng · @LBank_Indonesian',
      highlightMetric: 'TRABAR Ep.01',
      posterUrl: '/assets/posters/trabar_01.jpg',
      summaryId:
        'Episode perdana Live Trading Bareng komunitas di Telegram LBank Indonesia bersama Kurnia Bijaksana (Founder Evolution Trading) membahas outlook Bitcoin & altcoin.',
      summaryEn:
        'Inaugural Episode 1 live community trading session at LBank Indonesia Telegram featuring Kurnia Bijaksana (Founder of Evolution Trading).',
      url: 'https://t.me/LBankIndonesianNews/2421',
    },
    {
      id: 'evt-ama-lbank-cryptoeverytime',
      exchangeId: 'lbank',
      exchangeName: 'LBank × CryptoEverytime',
      category: 'ama',
      sortDate: '2023-09-16',
      dateLabel: '16 Sep 2023',
      titleId: 'Live AMA CryptoEverytime × LBank Indonesia (Ferry Surya Windy)',
      titleEn: 'CryptoEverytime × LBank Indonesia Live AMA',
      format: 'Telegram Live AMA · $50 Pool',
      highlightMetric: '$50 Pool · BD LBank',
      posterUrl: '/assets/posters/lbank_ama_cryptoeverytime.jpg',
      summaryId:
        'Narasumber BD LBank Indonesia di grup CryptoEverytime mengupas peluang listing dan promo perdagangan futures berhadiah $50.',
      summaryEn:
        'Guest BD LBank Indonesia speaker at CryptoEverytime discussing token listings and futures promos.',
      url: 'https://t.me/LBankIndonesianNews/2328',
    },
    {
      id: 'evt-ama-lbank-laskar',
      exchangeId: 'lbank',
      exchangeName: 'LBank × Laskar Crypto',
      category: 'ama',
      sortDate: '2023-09-14',
      dateLabel: '14 Sep 2023',
      titleId: 'Live AMA Laskar Crypto × LBank Indonesia (Ferry Surya W.)',
      titleEn: 'Laskar Crypto × LBank Indonesia Live AMA',
      format: 'Telegram Live AMA · $50 USDT',
      highlightMetric: '$50 USDT · BD LBank',
      posterUrl: '/assets/posters/lbank_ama_laskar.jpg',
      summaryId:
        'Hadir sebagai LBank BD pada sesi Live AMA bersama komunitas Laskar Crypto membagikan insight pasar dan hadiah total $50 USDT.',
      summaryEn:
        'Represented LBank as BD speaker on Laskar Crypto’s Live AMA session with $50 USDT community rewards.',
      url: 'https://t.me/CHVerse/2898',
    },
    {
      id: 'evt-coop-accumulus',
      exchangeId: 'chverse',
      exchangeName: 'Accumulus × CHVerse',
      category: 'cooperation',
      sortDate: '2023-09-13',
      dateLabel: '13 Sep 2023',
      titleId: 'Kemitraan Resmi CHVerse Community × Accumulus Exchange',
      titleEn: 'Official CHVerse Community × Accumulus Exchange Partnership',
      format: 'Exchange Partnership · Web3 Panel',
      highlightMetric: 'Partnership',
      posterUrl: '/assets/posters/coop_accumulus.jpg',
      summaryId:
        'Kemitraan resmi komunitas CHVerse dengan Accumulus Exchange mendukung ekspansi pasar dan diskusi investasi venture Web3.',
      summaryEn:
        'Official community partnership between CHVerse and Accumulus Exchange covering Web3 venture insights.',
      url: 'https://t.me/CHVerse/2891',
    },
    {
      id: 'evt-ama-rtt',
      exchangeId: 'chverse',
      exchangeName: 'Ride The Trend × CHVerse',
      category: 'ama',
      sortDate: '2023-09-13',
      dateLabel: '13 Sep 2023',
      titleId: 'Telegram AMA CHVerse × Ride The Trend ($1,000 Pool)',
      titleEn: 'CHVerse × Ride The Trend Telegram AMA ($1,000 Reward Pool)',
      format: 'Telegram AMA · $1,000 Prize Pool',
      highlightMetric: '$1,000 Pool',
      posterUrl: '/assets/posters/ama_rtt.jpg',
      summaryId:
        'Penyelenggaraan AMA kolaborasi antara komunitas CHVerse dan proyek Ride The Trend dengan total hadiah $1.000.',
      summaryEn:
        'Collaborative Telegram AMA between CHVerse Community and Ride The Trend featuring a $1,000 reward pool.',
      url: 'https://t.me/CHVerse/2887',
    },
    {
      id: 'evt-ama-lbank-404daily',
      exchangeId: 'lbank',
      exchangeName: 'LBank × 404 Daily Crypto',
      category: 'ama',
      sortDate: '2023-09-12',
      dateLabel: '12 Sep 2023',
      titleId: 'AMA Twitter Space 404 Daily Crypto × LBank Indonesia (Ferry Surya Windy)',
      titleEn: '404 Daily Crypto × LBank Indonesia Twitter Space AMA',
      format: 'Twitter Space AMA · $50 USDT',
      highlightMetric: '$50 USDT · BD LBank',
      posterUrl: '/assets/posters/lbank_ama_404daily.jpg',
      summaryId:
        'Menjadi Speaker BD LBank Indonesia di Twitter Space bersama 404 Daily Crypto membahas tren perdagangan derivatif dan hadiah $50.',
      summaryEn:
        'LBank Indonesia BD speaker on 404 Daily Crypto’s Twitter Space AMA with $50 USDT rewards.',
      url: 'https://t.me/CHVerse/2884',
    },
    {
      id: 'evt-ama-lbank-blocdao',
      exchangeId: 'lbank',
      exchangeName: 'LBank × BlocDAO',
      category: 'ama',
      sortDate: '2023-09-10',
      dateLabel: '10 Sep 2023',
      titleId: 'AMA BlocDAO × LBank Indonesia: Free Trading Class (Host: Ferry Surya Windy)',
      titleEn: 'BlocDAO × LBank Indonesia AMA: Free Trading Class',
      format: 'Telegram AMA · Free Trading Class',
      highlightMetric: 'Host · BD LBank',
      posterUrl: '/assets/posters/chv_2860.jpg',
      summaryId:
        'Bertindak sebagai Host BD LBank Indonesia bersama Nia Shabira & Speaker Kurnia Bijaksana menghadirkan edukasi Free Class Trading di Telegram LBank Indonesia.',
      summaryEn:
        'Hosted the BlocDAO × LBank Indonesia AMA alongside Nia Shabira & Kurnia Bijaksana offering a Free Trading Class reward.',
      url: 'https://t.me/CHVerse/2860',
    },
    {
      id: 'evt-ama-lbank-idcrypto',
      exchangeId: 'lbank',
      exchangeName: 'LBank × IDCrypto',
      category: 'ama',
      sortDate: '2023-09-09',
      dateLabel: '9 Sep 2023',
      titleId: 'Text AMA IDCrypto (@idcryp_to) × LBank Indonesia (Ferry Surya)',
      titleEn: 'IDCrypto (@idcryp_to) × LBank Indonesia Text AMA',
      format: 'Telegram Text AMA · $50 Cashback Card',
      highlightMetric: '$50 Cashback',
      posterUrl: '/assets/posters/lbank_ama_idcrypto.jpg',
      summaryId:
        'Pembicara perwakilan LBank Indonesia pada Text AMA bersama komunitas IDCrypto dengan hadiah $50 Futures Cashback Card.',
      summaryEn:
        'LBank Indonesia speaker on IDCrypto’s Telegram Text AMA featuring $50 Futures Cashback Card prizes.',
      url: 'https://t.me/CHVerse/2873',
    },
    {
      id: 'evt-ama-lbank-fcm',
      exchangeId: 'lbank',
      exchangeName: 'LBank × FCM Community',
      category: 'ama',
      sortDate: '2023-09-08',
      dateLabel: '8 Sep 2023',
      titleId: 'Voice AMA FCM (@FCMchat) × LBank Indonesia (Ferry Surya Windy)',
      titleEn: 'FCM (@FCMchat) × LBank Indonesia Voice AMA',
      format: 'Telegram Voice AMA · $50 USDT',
      highlightMetric: 'Voice AMA · $50',
      posterUrl: '/assets/posters/lbank_ama_fcm.jpg',
      summaryId:
        'Narasumber BD LBank Indonesia pada Voice AMA perdana seri September 2023 bersama komunitas FCM Indonesia.',
      summaryEn:
        'LBank Indonesia BD speaker kicking off the September 2023 Voice AMA tour alongside FCM Indonesia.',
      url: 'https://t.me/CHVerse/2866',
    },
    {
      id: 'evt-ama-lbank-newfeature',
      exchangeId: 'lbank',
      exchangeName: 'LBank Indonesia',
      category: 'ama',
      sortDate: '2023-09-03',
      dateLabel: '3 Sep 2023',
      titleId: 'Telegram AMA LBank Indonesia: Eksplorasi Fitur Terbaru (Ferry Windy)',
      titleEn: 'LBank Indonesia Telegram AMA: Exploring Latest Platform Features',
      format: 'Official Telegram AMA · LBank ID',
      highlightMetric: 'Speaker · BD LBank',
      posterUrl: '/assets/posters/lbank_ama_newfeature.jpg',
      summaryId:
        'Pembicara tunggal sebagai BD LBank Indonesia memperkenalkan fitur terbaru aplikasi LBank Exchange kepada trader komunitas Indonesia.',
      summaryEn:
        'Solo BD LBank Indonesia speaker introducing LBank Exchange’s latest product updates to Indonesian traders.',
      url: 'https://t.me/CHVerse/2850',
    },
    {
      id: 'evt-ama-vcgamers-plena',
      exchangeId: 'web3',
      exchangeName: 'VCGamers × Plena Wallet',
      category: 'ama',
      sortDate: '2023-07-31',
      dateLabel: '31 Jul 2023',
      titleId: 'AMA With Dev: VCGamers × Plena Wallet × CHVerse',
      titleEn: 'AMA With Dev: VCGamers × Plena Wallet × CHVerse',
      format: 'Developer AMA · Telegram',
      highlightMetric: 'Web3 Partner',
      posterUrl: '/assets/posters/vcgamers_plena.jpg',
      summaryId:
        'Hadir sebagai Special Guest bersama tim developer VCGamers dan Plena Wallet membahas adopsi smart wallet Web3 di Indonesia.',
      summaryEn:
        'Featured Special Guest alongside VCGamers and Plena Wallet dev teams discussing Web3 smart wallet adoption in Indonesia.',
      url: 'https://t.me/vcgamers_news/387',
    },
    {
      id: 'evt-coop-bitget-chv',
      exchangeId: 'bitget',
      exchangeName: 'Bitget × CHVerse',
      category: 'cooperation',
      sortDate: '2023-07-31',
      dateLabel: '31 Jul 2023',
      titleId: 'Kemitraan Resmi CHVerse Community × Bitget Exchange Indonesia',
      titleEn: 'Official CHVerse Community × Bitget Exchange Partnership',
      format: 'Exchange Partnership · Copy Trade & Derivatives',
      highlightMetric: 'Bitget Partner',
      posterUrl: '/assets/posters/coop_bitget_chv.jpg',
      summaryId:
        'Memperbarui kemitraan strategis CHVerse bersama Bitget Indonesia dalam edukasi copy trading dan pertumbuhan komunitas trader aktif.',
      summaryEn:
        'Formalized strategic community partnership between CHVerse and Bitget Indonesia for copy-trading education.',
      url: 'https://t.me/CHVerse/2676',
    },
    {
      id: 'evt-coop-alphateam',
      exchangeId: 'chverse',
      exchangeName: 'Alpha Team · Hidden Gems',
      category: 'cooperation',
      sortDate: '2023-07-24',
      dateLabel: '4–24 Jul 2023',
      titleId: 'Kemitraan Strategis CHVerse × Hidden Gems Capital & Alpha Team',
      titleEn: 'CHVerse × Hidden Gems Capital & Alpha Team Strategic Alliances',
      format: 'VC & Agency Partnership · Link3 Backers',
      highlightMetric: 'Alliance',
      posterUrl: '/assets/posters/coop_alphateam.jpg',
      summaryId:
        'Menjalin kemitraan resmi dengan Hidden Gems Capital (4 Jul) dan Alpha Team (24 Jul) untuk sinergi riset proyek, inkubasi, dan event AMA.',
      summaryEn:
        'Established official alliances with Hidden Gems Capital (Jul 4) and Alpha Team (Jul 24) for Web3 project sourcing and AMA co-hosting.',
      url: 'https://t.me/CHVerse/2642',
    },
    {
      id: 'evt-chv-nftbadge',
      exchangeId: 'chverse',
      exchangeName: 'CHVerse × VCGamers × TaskOn',
      category: 'chverse_event',
      sortDate: '2023-07-17',
      dateLabel: '17 Jul – 17 Agu 2023',
      titleId: 'Event Resmi CHVerse: 5.000 Free CHVerse NFT Badge Giveaway',
      titleEn: 'Official CHVerse Event: 5,000 Free CHVerse NFT Badge Giveaway',
      format: 'Official NFT Campaign · TaskOn × VCGamers',
      highlightMetric: '5,000 NFTs',
      posterUrl: '/assets/posters/chv_nftbadge.jpg',
      summaryId:
        'Event resmi ekosistem CHVerse bersama VCGamers dan TaskOn membagikan 5.000 CHVerse NFT Badge eksklusif untuk anggota komunitas.',
      summaryEn:
        'Flagship official CHVerse community event with VCGamers and TaskOn distributing 5,000 exclusive CHVerse NFT Badges.',
      url: 'https://t.me/CHVerse/2554',
    },
    {
      id: 'evt-coop-beenetwork',
      exchangeId: 'web3',
      exchangeName: 'Bee Network × CHVerse',
      category: 'cooperation',
      sortDate: '2023-07-17',
      dateLabel: '17 Jul 2023',
      titleId: 'Kemitraan Resmi CHVerse Community × Bee Network International',
      titleEn: 'Official CHVerse Community × Bee Network Partnership',
      format: 'Web3 Ecosystem Partnership',
      highlightMetric: 'Partner',
      posterUrl: '/assets/posters/coop_beenetwork.jpg',
      summaryId:
        'Pengumuman kerja sama resmi komunitas antara CHVerse dan Bee Network dalam perluasan adopsi aplikasi Web3 berbasis komunitas.',
      summaryEn:
        'Official community partnership between CHVerse and Bee Network expanding Web3 mobile adoption.',
      url: 'https://t.me/CHVerse/2560',
    },
    {
      id: 'evt-lbank-35',
      exchangeId: 'lbank',
      exchangeName: 'LBank Exchange',
      category: 'ama',
      sortDate: '2023-07-08',
      dateLabel: '8 Jul 2023 · 35+ Event',
      titleId: 'Voice AMA Resmi LBank Exchange × CHVerse (35+ Rangkaian Event)',
      titleEn: 'Official LBank Exchange × CHVerse Voice AMA (35+ Event Series)',
      format: 'Telegram Voice AMA · Exclusive Merch',
      highlightMetric: '35+ Events',
      posterUrl: '/assets/posters/lbank_ama.jpg',
      summaryId:
        'Sesi Voice AMA resmi LBank Exchange × CHVerse di @CHVerse_Chat sebagai bagian dari 35+ kolaborasi AMA, kampanye listing, dan pertumbuhan trader.',
      summaryEn:
        'Official LBank Exchange × CHVerse Voice AMA at @CHVerse_Chat anchoring 35+ collaborative AMA and listing campaigns.',
      url: 'https://t.me/CHVerse/2464',
    },
    {
      id: 'evt-coop-vcgamers-nft-2023',
      exchangeId: 'vcgamers',
      exchangeName: 'VCGamers × CHVerse',
      category: 'cooperation',
      sortDate: '2023-07-10',
      dateLabel: '10 Jul 2023',
      titleId: 'VCGamers × CHVerse Official Limited Edition NFT Partnership',
      titleEn: 'VCGamers × CHVerse Official Limited Edition NFT Partnership',
      format: 'Web3 Brand Partnership · NFT Giveaway',
      highlightMetric: 'Limited NFT',
      posterUrl: '/assets/posters/coop_vcgamers_nft.jpg',
      summaryId:
        'Pengumuman kemitraan resmi antara VCGamers dan CHVerse disertai distribusi Limited Edition NFT eksklusif untuk anggota komunitas kedua ekosistem.',
      summaryEn:
        'Official brand partnership announcement between VCGamers and CHVerse featuring an exclusive Limited Edition NFT community giveaway.',
      url: 'https://t.me/CHVerse/2495',
    },
    {
      id: 'evt-coop-brcdex',
      exchangeId: 'brcdex',
      exchangeName: 'BRCDEX × @CHVerse',
      category: 'cooperation',
      sortDate: '2023-06-20',
      dateLabel: '20 Jun 2023',
      titleId: '@CHVerse × @BRCDEX Collaboration Giveaway (AMM · Swap · Launchpad)',
      titleEn: '@CHVerse × @BRCDEX Collaboration Giveaway (10 BRC-20 Whitelist)',
      format: 'BRC-20 Ecosystem Collab · 10 Whitelist',
      highlightMetric: '10 Whitelist',
      summaryId:
        'Kolaborasi promosi infrastruktur BRC-20 (AMM, Swap & Launchpad) antara @CHVerse dan @BRCDEX dengan 10 slot Whitelist Ordinals bagi komunitas.',
      summaryEn:
        'Cross-ecosystem collaboration between @CHVerse and @BRCDEX spotlighting BRC-20 AMM/Launchpad tools with 10 Ordinals whitelist spots.',
      url: 'https://t.me/CHVerse/2394',
    },
    {
      id: 'evt-coop-lbank-chv-strategic',
      exchangeId: 'lbank',
      exchangeName: 'LBank ID × Crypto Hunters',
      category: 'cooperation',
      sortDate: '2023-06-19',
      dateLabel: '19 Jun 2023',
      titleId: 'Strategic Partnership Resmi: LBank Indonesia × Komunitas Crypto Hunters',
      titleEn: 'Official Strategic Partnership: LBank Indonesia × Crypto Hunters',
      format: 'Strategic Exchange Partnership',
      highlightMetric: 'Strategic Partner',
      posterUrl: '/assets/posters/chv_2389.jpg',
      summaryId:
        'Pengumuman kemitraan strategis antara LBank Indonesia dan Komunitas Crypto Hunters (CHVerse) untuk edukasi pasar, event lokal, dan ekspansi trader.',
      summaryEn:
        'Official strategic partnership announcement uniting LBank Indonesia and Crypto Hunters (CHVerse) for local market growth.',
      url: 'https://t.me/CHVerse/2389',
    },
    {
      id: 'evt-ama-bullets',
      exchangeId: 'bullets',
      exchangeName: 'Bullets Finance × CHVerse',
      category: 'ama',
      sortDate: '2023-05-15',
      dateLabel: '15 Mei 2023',
      titleId: 'Official AMA Crypto Hunters × Bulletswap Finance ($5,000 Bounty)',
      titleEn: 'Official Crypto Hunters × Bulletswap Finance AMA ($5,000 Bounty)',
      format: 'Telegram AMA · DeFi Ecosystem',
      highlightMetric: '$5,000 Pool',
      posterUrl: '/assets/posters/chv_2248.jpg',
      summaryId:
        'Penyelenggaraan AMA resmi bersama Bulletswap Finance disertai peluncuran program kampanye komunitas senilai 5.000 USDC.',
      summaryEn:
        'Hosted official AMA with Bulletswap Finance paired with a 5,000 USDC community bounty campaign.',
      url: 'https://t.me/CHVerse/2321',
    },
    {
      id: 'evt-coop-bullets-chv',
      exchangeId: 'bullets',
      exchangeName: 'Bulletswap × Crypto Hunters',
      category: 'cooperation',
      sortDate: '2023-04-08',
      dateLabel: '8 Apr 2023',
      titleId: 'Official Partnership & Giveaway: Crypto Hunters × Bulletswap Finance',
      titleEn: 'Official Partnership & Giveaway: Crypto Hunters × Bulletswap Finance',
      format: 'DeFi Ecosystem Partnership · zkSync',
      highlightMetric: 'Official Partner',
      posterUrl: '/assets/posters/chv_2248.jpg',
      summaryId:
        'Kemitraan resmi komunitas Crypto Hunters bersama Bulletswap Finance di ekosistem zkSync, dilengkapi giveaway whitelist & reward komunitas.',
      summaryEn:
        'Official zkSync DeFi partnership between Crypto Hunters and Bulletswap Finance featuring community whitelist giveaways.',
      url: 'https://t.me/CHVerse/2248',
    },
    {
      id: 'evt-chv-nftsquare',
      exchangeId: 'chverse',
      exchangeName: 'CHVerse × NFT Square',
      category: 'chverse_event',
      sortDate: '2023-03-15',
      dateLabel: '15 Mar 2023',
      titleId: 'Event Resmi Crypto Hunters × NFT Square: CHVerse Membership NFT',
      titleEn: 'Official Crypto Hunters × NFT Square: CHVerse Membership NFT',
      format: 'Official NFT Membership · CHVerse',
      highlightMetric: 'Membership NFT',
      posterUrl: '/assets/posters/chv_nftsquare.jpg',
      summaryId:
        'Peluncuran resmi NFT Membership CHVerse bekerja sama dengan NFT Square untuk akses eksklusif komunitas Crypto Hunters.',
      summaryEn:
        'Official launch of the CHVerse Membership NFT in partnership with NFT Square for Crypto Hunters community members.',
      url: 'https://t.me/CHVerse/2190',
    },
    {
      id: 'evt-chv-ngobras-vcg',
      exchangeId: 'chverse',
      exchangeName: 'CHVerse × VCGamers',
      category: 'chverse_event',
      sortDate: '2023-02-20',
      dateLabel: '20 Feb 2023',
      titleId: 'NGOBRAS Live Telegram: CHVerse × Tim VCGamers & Ransverse',
      titleEn: 'NGOBRAS Telegram Live: CHVerse × VCGamers & Ransverse Sharing',
      format: 'Official CHVerse Event · Sharing Session',
      highlightMetric: 'Live NGOBRAS',
      posterUrl: '/assets/posters/chv_ngobras_vcg.jpg',
      summaryId:
        'Sesi berbagi komunitas resmi di Telegram @CryptoHuntersForum mengulas perkembangan ekosistem VCGamers dan proyek Ransverse.',
      summaryEn:
        'Official community sharing session at @CryptoHuntersForum covering VCGamers and Ransverse ecosystem milestones.',
      url: 'https://t.me/CHVerse/2093',
    },
    {
      id: 'evt-chv-reku-bappebti',
      exchangeId: 'reku',
      exchangeName: 'Reku × Bappebti',
      category: 'chverse_event',
      sortDate: '2023-02-15',
      dateLabel: '15 Feb 2023',
      titleId: 'Reku Live AMA Roadshow × Crypto Hunters — Bulan Literasi Kripto',
      titleEn: 'Reku Live AMA Roadshow × Crypto Hunters — Crypto Literacy Month',
      format: 'Official AMA Roadshow · Bappebti',
      highlightMetric: 'Bappebti Roadshow',
      posterUrl: '/assets/posters/reku_bappebti.jpg',
      summaryId:
        'Terpilih sebagai mitra media komunitas resmi dalam Reku Live AMA Roadshow mendukung agenda Bulan Literasi Kripto bersama Bappebti.',
      summaryEn:
        'Selected as an official community media partner for Reku’s Live AMA Roadshow supporting Bappebti’s Crypto Literacy Month.',
      url: 'https://t.me/Reku_id/832138',
    },
    {
      id: 'evt-binance-live',
      exchangeId: 'binance',
      exchangeName: 'Binance Live',
      category: 'trabar',
      sortDate: '2023-02-03',
      dateLabel: '3 Feb 2023',
      titleId: 'Live Analisa Market Perdana di Binance Live (CHVerse_Official)',
      titleEn: 'Inaugural Live Market Analysis on Binance Live (CHVerse_Official)',
      format: 'Binance Live Stream · Giftcard & TA',
      highlightMetric: 'Binance Live',
      posterUrl: '/assets/posters/binance_live.jpg',
      summaryId:
        'Memimpin langsung sesi perdana analisa teknikal dan pembacaan tren pasar kripto di kanal resmi Binance Live CHVerse_Official.',
      summaryEn:
        'Led inaugural live technical market analysis and trend breakdowns on the official CHVerse_Official Binance Live channel.',
      url: 'https://t.me/CHVerse_Trading/10738',
    },
    {
      id: 'evt-bybit-copytrade',
      exchangeId: 'bybit',
      exchangeName: 'Bybit',
      category: 'ama',
      sortDate: '2023-01-30',
      dateLabel: '30 Jan 2023',
      titleId: 'Bybit × Crypto Hunters Special AMA: Profit Mudah dari Copy Trade',
      titleEn: 'Bybit × Crypto Hunters Special AMA: Copy Trade Strategy',
      format: 'Special AMA · $50 USDT Reward',
      highlightMetric: '$50 USDT',
      posterUrl: '/assets/posters/bybit_copytrade.jpg',
      summaryId:
        'Host AMA bersama Hizkia Tarmadi (Bybit Indonesia Ambassador) mengupas strategi Copy Trade Bybit dengan total hadiah $50 USDT.',
      summaryEn:
        'Hosted Special AMA with Bybit Indonesia Ambassador Hizkia Tarmadi covering Copy Trade mechanics and a $50 USDT pool.',
      url: 'https://t.me/CHVerse_Trading/10720',
    },
    {
      id: 'evt-coop-reku-chv',
      exchangeId: 'reku',
      exchangeName: 'Reku.id × Crypto Hunters',
      category: 'cooperation',
      sortDate: '2023-01-17',
      dateLabel: '17 Jan 2023',
      titleId: 'Partnership Announcement Resmi: Reku.id × Crypto Hunters',
      titleEn: 'Official Partnership Announcement: Reku.id × Crypto Hunters',
      format: 'Licensed Exchange Partnership · Bappebti',
      highlightMetric: 'Official Partner',
      posterUrl: '/assets/posters/reku_bappebti.jpg',
      summaryId:
        'Menjalin kemitraan resmi antara bursa kripto berlisensi Reku.id dan komunitas Crypto Hunters dalam mendorong literasi aset digital teregulasi.',
      summaryEn:
        'Formalized partnership between licensed Indonesian exchange Reku.id and Crypto Hunters for regulated market education.',
      url: 'https://t.me/CHVerse/1939',
    },
    // 2022
    {
      id: 'evt-coop-ninneko',
      exchangeId: 'chverse',
      exchangeName: 'Ninneko × CryptoHunters',
      category: 'cooperation',
      sortDate: '2022-12-14',
      dateLabel: '14 Des 2022',
      titleId: 'Partnership & Partner Box Campaign: Ninneko × CryptoHunters',
      titleEn: 'Ninneko × CryptoHunters Official Partnership & Partner Box Event',
      format: 'GameFi Partnership · 200 NFT Partner Boxes',
      highlightMetric: 'Partner Box',
      posterUrl: '/assets/posters/chv_1877.jpg',
      summaryId:
        'Kolaborasi komunitas antara game blockchain Ninneko dan CryptoHunters menghadirkan hingga 200 Partner Box eksklusif bagi pengguna baru.',
      summaryEn:
        'GameFi community campaign pairing Ninneko and CryptoHunters with up to 200 exclusive Partner NFT Boxes.',
      url: 'https://t.me/CHVerse/1877',
    },
    {
      id: 'evt-evolution-nov22',
      exchangeId: 'cfund',
      exchangeName: 'Evolution Trading',
      category: 'trabar',
      sortDate: '2022-11-05',
      dateLabel: '5 Nov 2022',
      titleId: 'Guest Star Live Analysis — Evolution Trading Indonesia',
      titleEn: 'Featured Guest Analyst — Evolution Trading Indonesia Live',
      format: 'YouTube Live · Chart Analysis',
      highlightMetric: 'Guest Analyst',
      posterUrl: '/assets/posters/evolution_nov22.jpg',
      summaryId:
        'Bintang tamu analis bersama komunitas Evolution Trading Indonesia membahas teknik pembacaan struktur pasar dan setup altcoin.',
      summaryEn:
        'Featured guest analyst with Evolution Trading Indonesia breaking down market structure and altcoin chart setups.',
      url: 'https://t.me/CHVerse_Trading/6106',
    },
    {
      id: 'evt-chv-cfund-ama',
      exchangeId: 'cfund',
      exchangeName: 'PT. CFUND Asia',
      category: 'chverse_event',
      sortDate: '2022-09-29',
      dateLabel: '29 Sep 2022',
      titleId: 'Official Telegram AMA PT. CFUND Asia: Crypto Outlook Q4 2022 & 2023',
      titleEn: 'PT. CFUND Asia Official AMA: Q4 2022 & 2023 Crypto Outlook',
      format: 'Official Company AMA · Telegram',
      highlightMetric: 'CFUND Asia',
      posterUrl: '/assets/posters/chv_cfund_ama.jpg',
      summaryId:
        'Membawakan sesi AMA resmi CFund Asia membahas prospek pasar kuartal IV 2022 hingga 2023 serta strategi pengelolaan aset.',
      summaryEn:
        'Hosted official CFund Asia Telegram AMA covering Q4 2022 through 2023 market outlook and asset allocation.',
      url: 'https://t.me/CHVerse/1796',
    },
    {
      id: 'evt-coop-motoverse',
      exchangeId: 'chverse',
      exchangeName: 'Motoverse · Taroverse',
      category: 'cooperation',
      sortDate: '2022-09-16',
      dateLabel: 'Mar – Sep 2022',
      titleId: 'Kemitraan & Community Allocation: Crypto Hunters × Motoverse & Taroverse',
      titleEn: 'Crypto Hunters × Motoverse & Taroverse Community Allocation',
      format: 'GameFi & Web3 Partnership',
      highlightMetric: 'Allocation',
      summaryId:
        'Kolaborasi alokasi komunitas dan promosi proyek Web3 GameFi bersama Taroverse (28 Mar 2022) serta Motoverse (16 Sep 2022).',
      summaryEn:
        'Coordinated private community allocations and GameFi outreach with Taroverse (Mar 2022) and Motoverse (Sep 2022).',
      url: 'https://t.me/CHVerse/1788',
    },
    {
      id: 'evt-ama-bitrue',
      exchangeId: 'bitrue',
      exchangeName: 'Bitrue × Crypto Hunters',
      category: 'ama',
      sortDate: '2022-09-09',
      dateLabel: '9 Sep 2022',
      titleId: 'Official AMA Crypto Hunters × Bitrue Exchange',
      titleEn: 'Official Crypto Hunters × Bitrue Exchange AMA',
      format: 'Telegram AMA · Exchange Ecosystem',
      highlightMetric: 'Bitrue AMA',
      posterUrl: '/assets/posters/ama_bitrue.jpg',
      summaryId:
        'Sesi AMA resmi antara Crypto Hunters dan tim promosi Bitrue Exchange membahas fitur perdagangan dan program komunitas.',
      summaryEn:
        'Official Telegram AMA between Crypto Hunters and Bitrue’s Promotion Manager covering platform tools and user programs.',
      url: 'https://t.me/CHVerse/1786',
    },
    {
      id: 'evt-ama-365rcs',
      exchangeId: 'chverse',
      exchangeName: '365rcs.com × Crypto Hunters',
      category: 'ama',
      sortDate: '2022-09-06',
      dateLabel: '5–6 Sep 2022',
      titleId: 'Official AMA Crypto Hunters × 365rcs.com (CFO Showcase)',
      titleEn: 'Official Crypto Hunters × 365rcs.com AMA',
      format: 'Telegram AMA · Project Showcase',
      highlightMetric: '365rcs AMA',
      posterUrl: '/assets/posters/ama_365rcs.jpg',
      summaryId:
        'Menyelenggarakan sesi AMA resmi bersama Chief Financial Officer 365rcs.com untuk memperkenalkan model produk di grup Crypto Hunters.',
      summaryEn:
        'Hosted official community AMA with the Chief Financial Officer of 365rcs.com inside the Crypto Hunters forum.',
      url: 'https://t.me/CHVerse/1785',
    },
    {
      id: 'evt-ama-bkex',
      exchangeId: 'bkex',
      exchangeName: 'BKEX × Crypto Hunters',
      category: 'ama',
      sortDate: '2022-08-24',
      dateLabel: '24 Agu 2022',
      titleId: 'Official AMA Crypto Hunters × BKEX Global Exchange',
      titleEn: 'Official Crypto Hunters × BKEX Global Exchange AMA',
      format: 'Telegram AMA · Global Exchange',
      highlightMetric: 'BKEX AMA',
      posterUrl: '/assets/posters/ama_bkex.jpg',
      summaryId:
        'Penyelenggaraan AMA resmi antara Crypto Hunters dan tim BKEX Global membahas fitur perdagangan, listing, serta peluang pengguna Indonesia.',
      summaryEn:
        'Hosted official Telegram AMA connecting Crypto Hunters traders with the BKEX Global team on spot markets and user onboarding.',
      url: 'https://t.me/CHVerse/1778',
    },
    {
      id: 'evt-ama-vcgamers-2022',
      exchangeId: 'vcgamers',
      exchangeName: 'VCGamers × Crypto Hunters',
      category: 'ama',
      sortDate: '2022-08-09',
      dateLabel: '9 Agu 2022',
      titleId: 'Official AMA Crypto Hunters × VCGamers ($VCG Ecosystem)',
      titleEn: 'Official Crypto Hunters × VCGamers ($VCG Ecosystem) AMA',
      format: 'Telegram AMA · Web3 Gaming',
      highlightMetric: 'VCGamers AMA',
      posterUrl: '/assets/posters/ama_vcgamers_2022.jpg',
      summaryId:
        'Sesi AMA perdana Crypto Hunters bersama tim VCGamers mengupas utilitas token $VCG dan pengembangan ekosistem Ransverse.',
      summaryEn:
        'Inaugural Crypto Hunters AMA with VCGamers unpacking $VCG token utility and the Ransverse Web3 gaming ecosystem.',
      url: 'https://t.me/CHVerse/1761',
    },
    {
      id: 'evt-ama-nobi',
      exchangeId: 'nobi',
      exchangeName: 'NOBI × Crypto Hunters',
      category: 'ama',
      sortDate: '2022-03-24',
      dateLabel: '24 Mar 2022',
      titleId: 'Official AMA Crypto Hunters × Aplikasi NOBI Indonesia',
      titleEn: 'Official Crypto Hunters × NOBI Indonesia App AMA',
      format: 'Telegram AMA · Crypto Yield & Staking',
      highlightMetric: 'NOBI AMA',
      posterUrl: '/assets/posters/ama_nobi.jpg',
      summaryId:
        'Memandu sesi AMA resmi Crypto Hunters bersama NOBI membahas kemudahan crypto staking, strategi yield, dan manajemen portofolio ritel.',
      summaryEn:
        'Hosted official Crypto Hunters AMA with NOBI covering simplified crypto staking, yield tools, and retail portfolio safety.',
      url: 'https://t.me/CHVerse/1573',
    },
    {
      id: 'evt-chv-vcg-shilling',
      exchangeId: 'chverse',
      exchangeName: 'Crypto Hunters × VCGamers',
      category: 'chverse_event',
      sortDate: '2022-08-29',
      dateLabel: '27 Agu – 3 Sep 2022',
      titleId: 'Event Resmi Crypto Hunters: VCG Shilling Contest & Aktivitas Member',
      titleEn: 'Official Crypto Hunters Event: VCG Shilling Contest & Member Drive',
      format: 'Official Community Contest · Gleam & Forum',
      highlightMetric: 'Community Event',
      posterUrl: '/assets/posters/chv_vcg_shilling.jpg',
      summaryId:
        'Rangkaian event resmi Crypto Hunters meliputi Event Keaktifan Mingguan Member dan VCGamers Shilling Contest.',
      summaryEn:
        'Official Crypto Hunters community campaign featuring weekly member activity prizes and the VCGamers Shilling Contest.',
      url: 'https://t.me/CHVerse/1781',
    },
    {
      id: 'evt-cuantalk',
      exchangeId: 'cfund',
      exchangeName: 'Crypto Cuanterus',
      category: 'trabar',
      sortDate: '2022-08-10',
      dateLabel: '10 Agu 2022',
      titleId: 'CuanTalk Live YouTube: Make Money Saat Bear Market via Trading Futures',
      titleEn: 'CuanTalk YouTube Live: Making Money in Bear Markets with Futures',
      format: 'YouTube Live Talkshow',
      highlightMetric: 'YouTube Live',
      posterUrl: '/assets/posters/cuantalk_yt.jpg',
      summaryId:
        'Narasumber utama di CuanTalk YouTube mengupas strategi menghasilkan cuan secara terukur saat fase bear market melalui instrumen futures.',
      summaryEn:
        'Featured YouTube Live speaker sharing disciplined futures strategies for navigating bear market cycles.',
      url: 'https://t.me/CryptoCUANTERUS/6788',
    },
    {
      id: 'evt-ama-bitget-cube',
      exchangeId: 'bitget',
      exchangeName: 'Bitget × CUBE',
      category: 'ama',
      sortDate: '2022-06-20',
      dateLabel: '20 Jun 2022',
      titleId: 'CHVerse × Bitget Global AMA Giveaway ($CUBE)',
      titleEn: 'CHVerse × Bitget Global $CUBE AMA Giveaway',
      format: 'Global AMA · Gleam Campaign',
      highlightMetric: 'Bitget × CUBE',
      posterUrl: '/assets/posters/ama_bitget_cube.jpg',
      summaryId:
        'Kolaborasi AMA bersama Bitget Global disertai distribusi reward token $CUBE bagi peserta komunitas CHVerse.',
      summaryEn:
        'Collaborative AMA with Bitget Global featuring $CUBE token rewards for CHVerse community participants.',
      url: 'https://t.me/CHVerse/1743',
    },
    {
      id: 'evt-bybit-id',
      exchangeId: 'bybit',
      exchangeName: 'Bybit',
      category: 'ama',
      sortDate: '2022-02-07',
      dateLabel: '7 Feb 2022',
      titleId: 'Official AMA Crypto Hunters × Bybit Indonesia ($100 Reward)',
      titleEn: 'Official Crypto Hunters × Bybit Indonesia AMA ($100 Pool)',
      format: 'Telegram AMA · Bybit Indonesia',
      highlightMetric: '$100 Reward',
      posterUrl: '/assets/posters/bybit_id_ama.jpg',
      summaryId:
        'Sesi diskusi interaktif komunitas bersama Ambassador Bybit Indonesia membahas produk derivatif dan kampanye pengguna baru.',
      summaryEn:
        'Interactive AMA with the Bybit Indonesia Ambassador covering derivatives tools and user onboarding.',
      url: 'https://t.me/CHVerse_Trading/9360',
    },
    // 2021
    {
      id: 'evt-coop-tko-sandbox',
      exchangeId: 'tokocrypto',
      exchangeName: 'Tokocrypto × The Sandbox',
      category: 'cooperation',
      sortDate: '2021-12-27',
      dateLabel: '27 Des 2021',
      titleId: 'Tokocrypto Indonesia × The Sandbox ($54 SAND First 10,000 Users)',
      titleEn: 'Tokocrypto Indonesia × The Sandbox (10 SAND · $54 Campaign)',
      format: 'Official Exchange & Metaverse Campaign',
      highlightMetric: '10 SAND / $54',
      posterUrl: '/assets/posters/coop_tko_sandbox.jpg',
      summaryId:
        'Aktivasi kampanye kolaborasi Tokocrypto Indonesia bersama The Sandbox ($SAND) dengan reward 10 SAND (~$54) bagi pengguna baru terverifikasi via komunitas Crypto Hunters.',
      summaryEn:
        'Coordinated Tokocrypto Indonesia × The Sandbox campaign offering 10 SAND (~$54) per eligible new user via Crypto Hunters.',
      url: 'https://t.me/CHVerse/1302',
    },
    {
      id: 'evt-chv-bybit-pintu',
      exchangeId: 'bybit',
      exchangeName: 'Bybit × PINTU × CHVerse',
      category: 'chverse_event',
      sortDate: '2021-11-12',
      dateLabel: '12–21 Nov 2021',
      titleId: 'Event Khusus Member Crypto Hunters: Bybit × PINTU ($50 + 10 PTU)',
      titleEn: 'Exclusive Crypto Hunters Campaign: Bybit × PINTU ($50 + 10 PTU)',
      format: 'Official Exchange Co-Promo · Apple Watch Draw',
      highlightMetric: '$50 + 10 PTU',
      posterUrl: '/assets/posters/chv_1145.jpg',
      summaryId:
        'Kolaborasi khusus untuk anggota Crypto Hunters bersama Bybit Global dan PINTU menghadirkan bonus trading $50, 10 token PTU, dan undian Apple Watch.',
      summaryEn:
        'Exclusive dual-exchange collaboration between Bybit and PINTU for Crypto Hunters members offering $50 trading bonus and 10 PTU.',
      url: 'https://t.me/CHVerse/1145',
    },
    {
      id: 'evt-coop-tko-1500',
      exchangeId: 'tokocrypto',
      exchangeName: 'Tokocrypto × Crypto Hunters',
      category: 'cooperation',
      sortDate: '2021-10-18',
      dateLabel: '18 Okt 2021',
      titleId: 'Tokocrypto × Crypto Hunters Bagi-Bagi Airdrop 1.500 TKO',
      titleEn: 'Tokocrypto × Crypto Hunters 1,500 TKO Community Airdrop',
      format: 'Official Exchange Airdrop Partnership',
      highlightMetric: '1.500 TKO',
      posterUrl: '/assets/posters/coop_tko_1500.jpg',
      summaryId:
        'Program kemitraan khusus antara Tokocrypto dan komunitas Crypto Hunters dengan total distribusi hadiah airdrop 1.500 TKO bagi anggota aktif.',
      summaryEn:
        'Official partner airdrop event between Tokocrypto and Crypto Hunters distributing 1,500 TKO across active community members.',
      url: 'https://t.me/CHVerse/1120',
    },
    {
      id: 'evt-evolution-oct21',
      exchangeId: 'cfund',
      exchangeName: 'Evolution Trading',
      category: 'trabar',
      sortDate: '2021-10-02',
      dateLabel: '2 Okt 2021',
      titleId: 'Evolution Trading Live: Setelah REKTember, UPtober atau OktoBEAR?',
      titleEn: 'Evolution Trading Live: After REKTember — UPtober or OktoBEAR?',
      format: 'YouTube Live · CFund & Crypto Hunters',
      highlightMetric: 'Live Outlook',
      posterUrl: '/assets/posters/evolution_oct21.jpg',
      summaryId:
        'Live analisis pasar kripto bersama tim Evolution Trading membahas arah tren Q4 pasca koreksi September.',
      summaryEn:
        'Live Q4 trend outlook session with Evolution Trading evaluating post-September market structure.',
      url: 'https://t.me/CHVerse_Trading/8690',
    },
    {
      id: 'evt-coop-defina',
      exchangeId: 'chverse',
      exchangeName: 'Defina Finance × CH',
      category: 'cooperation',
      sortDate: '2021-09-10',
      dateLabel: '10 Sep 2021',
      titleId: 'Official Partnership: Crypto Hunters × Defina.finance (GameFi & NFT)',
      titleEn: 'Official Partnership: Crypto Hunters × Defina.finance (GameFi & NFT)',
      format: 'Blockchain GameFi Partnership',
      highlightMetric: 'GameFi Partner',
      posterUrl: '/assets/posters/coop_defina.jpg',
      summaryId:
        'Kemitraan resmi komunitas Crypto Hunters bersama proyek GameFi & DeFi Defina.finance untuk ekspansi pasar dan edukasi NFT P2E di Indonesia.',
      summaryEn:
        'Official partnership between Crypto Hunters and Defina.finance expanding P2E GameFi & NFT literacy in Indonesia.',
      url: 'https://t.me/CHVerse/1083',
    },
    {
      id: 'evt-ama-shibanova',
      exchangeId: 'chverse',
      exchangeName: 'ShibaNovaDEX × CH',
      category: 'ama',
      sortDate: '2021-07-21',
      dateLabel: '21 Jul 2021',
      titleId: 'Official AMA Crypto Hunters × ShibaNovaDEX',
      titleEn: 'Official Crypto Hunters × ShibaNovaDEX AMA',
      format: 'Telegram AMA · BSC DeFi Yield',
      highlightMetric: 'DeFi AMA',
      posterUrl: '/assets/posters/ama_shibanova.jpg',
      summaryId:
        'Memandu sesi AMA resmi Crypto Hunters bersama tim ShibaNovaDEX mengupas mekanisme farming dan likuiditas ekosistem BSC.',
      summaryEn:
        'Hosted official Crypto Hunters AMA with ShibaNovaDEX exploring BSC yield mechanics and liquidity rewards.',
      url: 'https://t.me/CHVerse/995',
    },
    {
      id: 'evt-ama-moonxbt',
      exchangeId: 'moonxbt',
      exchangeName: 'MoonXBT × Crypto Hunters',
      category: 'ama',
      sortDate: '2021-07-15',
      dateLabel: 'Jul 2021',
      titleId: 'Official AMA Crypto Hunters × @moonxbtindonesia ($100 Bonus Trading)',
      titleEn: 'Official Crypto Hunters × MoonXBT Indonesia AMA ($100 Bonus)',
      format: 'Telegram AMA · $100 Trading Bonus',
      highlightMetric: '$100 Bonus',
      posterUrl: '/assets/posters/ama_moonxbt.jpg',
      summaryId:
        'Penyelenggaraan AMA resmi bersama tim @moonxbtindonesia memperkenalkan fitur light-contract dan social trading beserta hadiah bonus $100.',
      summaryEn:
        'Hosted official AMA with @moonxbtindonesia introducing light-contract derivatives and social trading with a $100 bonus pool.',
      url: 'https://t.me/CHVerse/992',
    },
    {
      id: 'evt-ama-erebus',
      exchangeId: 'chverse',
      exchangeName: 'Erebus Project × CH',
      category: 'ama',
      sortDate: '2021-07-08',
      dateLabel: '8 Jul 2021',
      titleId: 'Official AMA Crypto Hunters × Erebus Project',
      titleEn: 'Official Crypto Hunters × Erebus Project AMA',
      format: 'Telegram AMA · Project Showcase',
      highlightMetric: 'Project AMA',
      posterUrl: '/assets/posters/ama_erebus.jpg',
      summaryId:
        'Menyelenggarakan sesi AMA interaktif bersama tim inti Erebus Project untuk memperkenalkan roadmap dan utilitas token kepada komunitas.',
      summaryEn:
        'Hosted interactive community AMA with Erebus Project introducing roadmap milestones and token utility.',
      url: 'https://t.me/CHVerse/987',
    },
    {
      id: 'evt-tokocrypto-ama',
      exchangeId: 'tokocrypto',
      exchangeName: 'Tokocrypto',
      category: 'ama',
      sortDate: '2021-06-21',
      dateLabel: '21 Jun 2021',
      titleId: 'Official AMA Crypto Hunters × Tokocrypto ($100 TKO)',
      titleEn: 'Official Crypto Hunters × Tokocrypto AMA ($100 TKO)',
      format: 'Telegram AMA · $100 TKO Reward',
      highlightMetric: '$100 TKO',
      posterUrl: '/assets/posters/tokocrypto_ama.jpg',
      summaryId:
        'Host AMA resmi bersama Christine Natalia (Community Engagement Executive Tokocrypto) membahas TKO Lock dan ekosistem teregulasi Indonesia.',
      summaryEn:
        'Hosted official AMA with Tokocrypto Community Engagement Executive Christine Natalia on TKO Lock and Indonesia’s licensed market.',
      url: 'https://t.me/CryptoHuntersAMA/334',
    },
    {
      id: 'evt-coop-cyberpeach',
      exchangeId: 'chverse',
      exchangeName: 'Cyberpeach × CryptoHuntersID',
      category: 'cooperation',
      sortDate: '2021-06-10',
      dateLabel: '10 Jun 2021',
      titleId: 'Kolaborasi Komunitas: Cyberpeach × Petani Online & CryptoHuntersID ($200)',
      titleEn: 'Community Collab: Cyberpeach × Petani Online & CryptoHuntersID ($200)',
      format: 'Cross-Community Partnership · $200 Pool',
      highlightMetric: '$200 Pool',
      posterUrl: '/assets/posters/chv_931.jpg',
      summaryId:
        'Kolaborasi giveaway ekosistem DeFi BSC antara Cyberpeach, Petani Online Indonesia, dan CryptoHuntersID dengan reward pool $200.',
      summaryEn:
        'Joint BSC DeFi community giveaway connecting Cyberpeach, Petani Online Indonesia, and CryptoHuntersID ($200 pool).',
      url: 'https://t.me/CHVerse/931',
    },
    {
      id: 'evt-coop-bingx-mxc-ttdx',
      exchangeId: 'mexc',
      exchangeName: 'MEXC (MXC) · BingX · TurtleDex',
      category: 'cooperation',
      sortDate: '2021-06-09',
      dateLabel: '2021 – 2025',
      titleId: 'Kemitraan Ekspansi Pasar: BingX, MEXC (ex-MXC) & CryptoTycoon / TurtleDex',
      titleEn: 'Market Expansion Partnerships: BingX, MEXC (ex-MXC) & TurtleDex',
      format: 'Exchange & DeFi Ecosystem Partner',
      highlightMetric: 'LinkedIn & CHVerse',
      posterUrl: '/assets/posters/coop_mxc_ctt.jpg',
      summaryId:
        'Kolaborasi berkelanjutan sebagai Project Partner, Community Builder & Market Expansion bersama BingX, MXC/MEXC (listing CryptoTycoon $CTT), serta TurtleDex ($TTDX).',
      summaryEn:
        'Ongoing Project Partner, Community Builder & Market Expansion work with BingX, MXC/MEXC listings, and TurtleDex ($TTDX).',
      url: 'https://t.me/CHVerse/925',
    },
    {
      id: 'evt-ama-props',
      exchangeId: 'chverse',
      exchangeName: 'Props Project × Crypto Hunters',
      category: 'ama',
      sortDate: '2021-06-02',
      dateLabel: '2 Jun 2021',
      titleId: 'Official AMA Crypto Hunters × Props Project',
      titleEn: 'Official Crypto Hunters × Props Project AMA',
      format: 'Telegram AMA · Loyalty Protocol',
      highlightMetric: 'Props AMA',
      posterUrl: '/assets/posters/ama_props.jpg',
      summaryId:
        'Menyelenggarakan sesi AMA resmi Crypto Hunters bersama tim Props Project membahas ekosistem reward terdesentralisasi untuk aplikasi konsumen.',
      summaryEn:
        'Hosted official Crypto Hunters AMA with Props Project covering decentralized user loyalty and app-token rewards.',
      url: 'https://t.me/CHVerse/908',
    },
    {
      id: 'evt-coop-mdex',
      exchangeId: 'chverse',
      exchangeName: 'MDEX × Crypto Hunters',
      category: 'ama',
      sortDate: '2021-05-06',
      dateLabel: '6 Mei 2021',
      titleId: 'Official MDEX Partnership: AMA & $BIFI Community Giveaway',
      titleEn: 'Official MDEX Partnership: AMAs & $BIFI Community Giveaway',
      format: 'BSC DEX Partnership & AMA Series',
      highlightMetric: 'MDEX × $BIFI',
      posterUrl: '/assets/posters/ama_mdex.jpg',
      summaryId:
        'Kemitraan resmi ekosistem BSC merayakan peluncuran MDEX melalui rangkaian AMA dan giveaway token $BIFI di kanal Crypto Hunters.',
      summaryEn:
        'Official BSC ecosystem campaign celebrating MDEX’s arrival with collaborative AMAs and $BIFI token giveaways.',
      url: 'https://t.me/CHVerse/811',
    },
    {
      id: 'evt-ama-prostarter',
      exchangeId: 'chverse',
      exchangeName: 'ProStarter × Crypto Hunters',
      category: 'ama',
      sortDate: '2021-04-07',
      dateLabel: '7 Apr 2021',
      titleId: 'Official AMA Crypto Hunters × ProStarter Launchpad',
      titleEn: 'Official Crypto Hunters × ProStarter Launchpad AMA',
      format: 'Telegram AMA · Cross-Chain Launchpad',
      highlightMetric: 'ProStarter AMA',
      posterUrl: '/assets/posters/ama_prostarter.jpg',
      summaryId:
        'Sesi Ask Me Anything resmi bersama tim ProStarter membahas platform IDO & fundraising terdesentralisasi bagi komunitas investor kripto.',
      summaryEn:
        'Hosted official AMA with ProStarter introducing cross-chain IDO mechanics and early-stage launchpad access.',
      url: 'https://t.me/CHVerse/697',
    },
    {
      id: 'evt-tokenomy-webinar-apr21',
      exchangeId: 'tokenomy',
      exchangeName: 'Tokenomy',
      category: 'trabar',
      sortDate: '2021-04-23',
      dateLabel: '12 Mar & 23 Apr 2021',
      titleId: 'Webinar TokenomyX & IG Live: Outlook Bitcoin Q2 & Breakout Trendline',
      titleEn: 'TokenomyX Webinar & IG Live: Q2 Bitcoin Outlook & Trendline Breakout',
      format: 'IG Live & Webinar · Tokenomy',
      highlightMetric: 'Featured Speaker',
      posterUrl: '/assets/posters/tokenomy_webinar.jpg',
      summaryId:
        'Pembicara bersama tim Business Development Tokenomy pada IG Live Q2 Outlook (12 Mar 2021) dan Webinar BTC Breakout Uptrend Trendline (23 Apr 2021).',
      summaryEn:
        'Featured speaker alongside Tokenomy BD for the Q2 Bitcoin Outlook IG Live (Mar 12) and BTC Trendline Breakout Webinar (Apr 23).',
      url: 'https://link3.to/itsmeferry',
    },
    {
      id: 'evt-ama-dailyswap',
      exchangeId: 'chverse',
      exchangeName: 'DailySwap · CafeSwap · Wynaut',
      category: 'ama',
      sortDate: '2021-03-17',
      dateLabel: '26 Feb – 21 Mar 2021',
      titleId: 'Seri AMA DeFi BSC: CafeSwap, DailySwap ($100) & Wynaut Project',
      titleEn: 'BSC DeFi AMA Series: CafeSwap, DailySwap ($100) & Wynaut Project',
      format: 'Telegram AMA · BSC DeFi',
      highlightMetric: '3 DeFi AMAs',
      posterUrl: '/assets/posters/ama_dailyswap.jpg',
      summaryId:
        'Penyelenggaraan rangkaian AMA ekosistem BSC bersama CafeSwap.finance (26 Feb), DailySwap (17 Mar, $100), dan Wynaut Project (21 Mar).',
      summaryEn:
        'Co-hosted BSC DeFi AMA series with CafeSwap.finance (Feb 26), DailySwap (Mar 17, $100), and Wynaut Project (Mar 21).',
      url: 'https://t.me/CHVerse/586',
    },
    {
      id: 'evt-mti-live-mar21',
      exchangeId: 'cfund',
      exchangeName: 'Moneybags Trade Indonesia',
      category: 'trabar',
      sortDate: '2021-03-03',
      dateLabel: '3 Mar 2021',
      titleId: 'MTI Live Trading: Pembahasan Outlook Crypto & Forex',
      titleEn: 'MTI Live Trading: Crypto & Forex Market Outlook',
      format: 'Live Trading · Co-Founder MTI',
      highlightMetric: 'MTI Live',
      posterUrl: '/assets/posters/mti_live_mar21.jpg',
      summaryId:
        'Live trading bersama jajaran Co-Founder Moneybags Trade Indonesia membedah pergerakan aset kripto dan forex secara real-time.',
      summaryEn:
        'Co-hosted live trading session alongside Moneybags Trade Indonesia founders analyzing live crypto and forex setups.',
      url: 'https://t.me/CHVerse/519',
    },
    {
      id: 'evt-bydfi-iglive',
      exchangeId: 'bydfi',
      exchangeName: 'BYDFi (ex-Bityard)',
      category: 'trabar',
      sortDate: '2021-02-19',
      dateLabel: '19 Feb 2021',
      titleId: 'Live Instagram Bityard Indo (sekarang BYDFi): Tips Cuan Bersama Ferry',
      titleEn: 'Bityard Indo (now BYDFi) IG Live: Trading Tips with Ferry Surya',
      format: 'Instagram Live · $15 Giveaway',
      highlightMetric: 'IG Live Guest',
      posterUrl: '/assets/posters/bityard_live.jpg',
      summaryId:
        'Narasumber IG Live resmi bersama Cindy Lau (BD Bityard Indo / BYDFi) membagikan strategi praktis trading kontrak kripto.',
      summaryEn:
        'Official Instagram Live guest speaker with Bityard Indo (now BYDFi) Business Development sharing contract trading strategies.',
      url: 'https://link3.to/itsmeferry',
    },
    {
      id: 'evt-okex-class',
      exchangeId: 'okx',
      exchangeName: 'OKX (ex-OKEx)',
      category: 'trabar',
      sortDate: '2021-01-16',
      dateLabel: 'Jan 2021',
      titleId: '#TradingClassOKExID: Trading Live Session bersama OKEx Indonesia',
      titleEn: '#TradingClassOKExID: Live Trading Class with OKEx Indonesia',
      format: 'Zoom Live Trading Class · $10–$15 Rebate',
      highlightMetric: 'Trading Coach',
      posterUrl: '/assets/posters/okex_class.jpg',
      summaryId:
        'Hadir sebagai Trading Coach bersama Adi (OKEx ID) membimbing open posisi live trading, manajemen risiko, dan edukasi derivatif di Zoom.',
      summaryEn:
        'Featured Trading Coach alongside Adi (OKEx ID), guiding live trade execution and risk management via Zoom.',
      url: 'https://t.me/CHVerse_Trading/3959',
    },
    // 2020
    {
      id: 'evt-mti-outlook-2021',
      exchangeId: 'cfund',
      exchangeName: 'Moneybags Trade Indonesia',
      category: 'trabar',
      sortDate: '2020-12-19',
      dateLabel: '19 Des 2020',
      titleId: 'Webinar Online Gratis MTI: Bitcoin & Gold Outlook 2021',
      titleEn: 'MTI Free Online Webinar: Bitcoin & Gold Outlook 2021',
      format: 'Zoom Webinar · Crypto & Gold',
      highlightMetric: '2021 Outlook',
      posterUrl: '/assets/posters/mti_outlook_2021.jpg',
      summaryId:
        'Pembicara bersama para founder MTI mengupas tuntas strategi trading serta investasi Bitcoin dan Emas menghadapi siklus 2021.',
      summaryEn:
        'Panel speaker with MTI founders breaking down Bitcoin and Gold investment strategies heading into 2021.',
      url: 'https://t.me/CHVerse/142',
    },
    {
      id: 'evt-coop-okex-defi',
      exchangeId: 'okx',
      exchangeName: 'OKX (ex-OKEx) × CH',
      category: 'cooperation',
      sortDate: '2020-12-10',
      dateLabel: '10 Des 2020',
      titleId: 'OKEx DeFi Campaign #OKExGiveaway (20.000 USDT Prize Pool)',
      titleEn: 'OKEx DeFi Campaign #OKExGiveaway (20,000 USDT Pool)',
      format: 'Official Exchange DeFi Campaign',
      highlightMetric: '20.000 USDT',
      posterUrl: '/assets/posters/coop_okex_defi.jpg',
      summaryId:
        'Aktivasi kampanye perdagangan dan deposit token DeFi terbaru di OKEx dengan total hadiah 20.000 USDT bagi trader komunitas CHVerse.',
      summaryEn:
        'Promoted OKEx’s DeFi token deposit and trading campaign with a 20,000 USDT community reward pool.',
      url: 'https://t.me/CHVerse/135',
    },
    {
      id: 'evt-tokenomy-cuan',
      exchangeId: 'tokenomy',
      exchangeName: 'Tokenomy',
      category: 'trabar',
      sortDate: '2020-08-28',
      dateLabel: 'Agu – Sep 2020 (6+ Sesi)',
      titleId: 'Terbukti Cuan Ep. 1 (+35% / 3 Hari), Webinar TokenomyX & Academy 33',
      titleEn: 'Terbukti Cuan Ep. 1 (+35% in 3 Days), TokenomyX Webinars & Academy 33',
      format: 'Live Trading · YouTube & Webinar Series',
      highlightMetric: '+35% in 3 Days',
      posterUrl: '/assets/posters/tokenomy_cuan.jpg',
      summaryId:
        'Mencatatkan profit +35% dalam 3 hari pada segmen perdana Tokenomy "Terbukti Cuan", Webinar TokenomyX #13 & #16 (18 Sep 2020), serta Tokenomy Academy 33.',
      summaryEn:
        'Delivered +35% profit in 3 days on Tokenomy’s inaugural "Terbukti Cuan" live trading episode, TokenomyX Webinars #13 & #16, and Academy 33.',
      url: 'https://t.me/tokenomyinfo/911',
    },
    {
      id: 'evt-binance-ama',
      exchangeId: 'binance',
      exchangeName: 'Binance',
      category: 'ama',
      sortDate: '2020-07-27',
      dateLabel: '27 Jul 2020',
      titleId: 'Crypto Hunters Official × Binance Indonesia AMA ($200 Reward)',
      titleEn: 'Crypto Hunters Official × Binance Indonesia AMA ($200 Pool)',
      format: 'Community AMA · $200 Prize Pool',
      highlightMetric: '$200 Reward',
      posterUrl: '/assets/posters/binance_ama.jpg',
      summaryId:
        'Penyelenggaraan AMA kolaborasi resmi bersama Rexy (Marketing Manager Binance Indonesia) membahas fitur ekosistem Binance dengan hadiah $200.',
      summaryEn:
        'Hosted official collaborative AMA with Binance Indonesia Marketing Manager Rexy covering ecosystem features and a $200 pool.',
      url: 'https://t.me/CHVerse_Trading/1951',
    },
    {
      id: 'evt-ama-atoken',
      exchangeId: 'web3',
      exchangeName: 'Global AToken',
      category: 'ama',
      sortDate: '2020-07-17',
      dateLabel: '17 Jul 2020',
      titleId: 'Crypto Hunters AMA: Global AToken Star Program (Zoom)',
      titleEn: 'Crypto Hunters AMA: Global AToken Star Program (Zoom)',
      format: 'Zoom Video AMA · Limited 50 Seats',
      highlightMetric: 'Zoom AMA',
      posterUrl: '/assets/posters/ama_atoken.jpg',
      summaryId:
        'Host sesi AMA eksklusif via Zoom bersama AToken Indonesia & Aliansi Koin memperkenalkan program Global AToken Star.',
      summaryEn:
        'Hosted exclusive Zoom AMA with AToken Indonesia and Aliansi Koin introducing the Global AToken Star Program.',
      url: 'https://t.me/CHVerse_Trading/2010',
    },
    {
      id: 'evt-bitget-ama',
      exchangeId: 'bitget',
      exchangeName: 'Bitget',
      category: 'ama',
      sortDate: '2020-07-15',
      dateLabel: '15 Jul 2020',
      titleId: 'AMA Bitget × Bang Pateng: Panduan Copy Trade di Bitget (100 USDT)',
      titleEn: 'Bitget × Bang Pateng AMA: Copy Trading Mastery (100 USDT)',
      format: 'Community AMA · 100 USDT Reward',
      highlightMetric: '100 USDT',
      posterUrl: '/assets/posters/bitget_ama.jpg',
      summaryId:
        'Narasumber edukasi cara menggunakan fitur Copy Trade Bitget bersama komunitas airdrop Indonesia dengan total hadiah 100 USDT.',
      summaryEn:
        'Guest educator explaining Bitget Copy Trade mechanics to Indonesian crypto users with a 100 USDT prize pool.',
      url: 'https://t.me/bangpateng_airdrop/1155',
    },
  ] as ExchangeEventItem[]
).sort((a, b) => b.sortDate.localeCompare(a.sortDate));

export const CORPORATE_EXPERIENCE: CorporateExperience[] = [
  {
    id: 'chverse',
    company: 'CHVerse Official (ex-CryptoHunters)',
    logoKey: 'chverse',
    period: 'Oct 2018 – Present',
    location: 'Indonesia · chverse.id',
    roleId: 'CEO & Founder Community Cryptocurrency',
    roleEn: 'CEO & Founder Community Cryptocurrency',
    category: 'crypto',
    summaryId:
      'Mendirikan dan memimpin CHVerse Official (sebelumnya CryptoHunters) sebagai komunitas cryptocurrency serta agensi digital Web3 yang mengelola kemitraan dengan 16 exchange dan puluhan proyek blockchain.',
    summaryEn:
      'Founded and leads CHVerse Official (formerly CryptoHunters), managing the cryptocurrency community and coordinating strategic partnerships across 16 global exchanges and Web3 ecosystems.',
    highlightsId: [
      'Managed community dan koordinasi kemitraan dengan 16 exchange serta 40+ proyek Web3',
      'Menyelenggarakan puluhan AMA, TRABAR/TRABAS, Binance Live, webinar edukasi, dan kampanye NFT',
    ],
    highlightsEn: [
      'Managed community operations and coordinated partnerships across 16 exchanges and 40+ Web3 projects',
      'Produced dozens of AMAs, TRABAR live trading series, Binance Live sessions, webinars, and NFT campaigns',
    ],
  },
  {
    id: 'lbank-bd',
    company: 'LBank Exchange',
    logoKey: 'lbank',
    period: 'Jul 2023 – 2024',
    location: 'Indonesia / Global',
    roleId: 'Business Development LBank Indonesia · Host AMA & TRABAR',
    roleEn: 'Business Development LBank Indonesia · AMA & Live Trading Host',
    category: 'crypto',
    summaryId:
      'Menjabat sebagai Business Development LBank Indonesia yang mewakili LBank di berbagai tur AMA komunitas nasional, memimpin 16 episode Trading Bareng (TRABAR/TRABAS), serta 35+ kampanye listing dan event.',
    summaryEn:
      'Served as Business Development for LBank Indonesia, representing the exchange across nationwide community AMA tours, 16 episodes of Trading Bareng (TRABAR/TRABAS), and 35+ listing campaigns.',
    highlightsId: [
      'Narasumber & Host resmi BD LBank Indonesia di 25+ tur AMA komunitas (FCM, Hidden Gems, BlocDAO, 4Tune, Auto Sultan, A&Q, dll.)',
      'Mengawal 16 episode rutin Trading Bareng & TRABAS LBank Indonesia serta akuisisi trader aktif',
    ],
    highlightsEn: [
      'Official BD LBank Indonesia speaker & host across 25+ community AMA tours (FCM, Hidden Gems, BlocDAO, 4Tune, Auto Sultan, A&Q, etc.)',
      'Led 16 regular Trading Bareng & TRABAS live trading episodes and Indonesian trader acquisition',
    ],
  },
  {
    id: 'bingx-partner',
    company: 'BingX Exchange',
    logoKey: 'bingx',
    period: 'LinkedIn Experience',
    location: 'Global / Indonesia',
    roleId: 'Community Builder & Project Partner',
    roleEn: 'Community Builder & Project Partner',
    category: 'crypto',
    summaryId:
      'Membangun pertumbuhan komunitas trader Indonesia dan menjembatani kemitraan proyek Web3, kampanye Launchpool, serta edukasi social copy trading di BingX Exchange.',
    summaryEn:
      'Built Indonesian trader community presence and coordinated Web3 project partnerships, launchpool campaigns, and social copy-trading education for BingX Exchange.',
    highlightsId: [
      'Pengembangan komunitas trader aktif dan aktivasi kampanye trading di ekosistem BingX',
      'Koordinasi kemitraan proyek serta eksposur listing token baru untuk pasar Indonesia',
    ],
    highlightsEn: [
      'Grew active local trader community participation and trading campaigns across BingX',
      'Coordinated Web3 project partnerships and new token listing exposure in Indonesia',
    ],
  },
  {
    id: 'mxc-partner',
    company: 'MEXC (ex-MXC Exchange)',
    logoKey: 'mexc',
    period: 'LinkedIn Experience',
    location: 'Global / Indonesia',
    roleId: 'Project Partner, Community Promoter & AMA Market Expansion Partner',
    roleEn: 'Project Partner, Community Promoter & AMA Market Expansion Partner',
    category: 'crypto',
    summaryId:
      'Berperan sebagai Project Partner & Community Promoter sejak era MXC hingga MEXC, mendukung penyelenggaraan AMA serta strategi ekspansi pasar untuk proyek dan pengguna Indonesia.',
    summaryEn:
      'Served as Project Partner & Community Promoter from the MXC era through MEXC, supporting AMA initiatives and Indonesian market expansion strategies.',
    highlightsId: [
      'Promosi komunitas untuk peluncuran token, Launchpad, dan kampanye listing di MXC/MEXC',
      'AMA & Market Expansion Partner guna memperluas adopsi pengguna kripto di Asia Tenggara',
    ],
    highlightsEn: [
      'Promoted token launches, Launchpad events, and spot listings across MXC/MEXC communities',
      'Drove AMA coordination and market expansion outreach across Southeast Asian crypto users',
    ],
  },
  {
    id: 'bydfi-affiliate',
    company: 'BYDFi (ex-Bityard)',
    logoKey: 'bydfi',
    period: 'LinkedIn Experience',
    location: 'Global / Indonesia',
    roleId: 'Affiliate Partner & Live Trading Educator',
    roleEn: 'Affiliate Partner & Live Trading Educator',
    category: 'crypto',
    summaryId:
      'Mitra afiliasi resmi sejak Bityard hingga rebrand menjadi BYDFi, membantu akuisisi trader aktif melalui edukasi derivatif dan sesi Instagram Live resmi bersama tim BD Indonesia.',
    summaryEn:
      'Official affiliate partner from Bityard through its BYDFi rebrand, onboarding active derivatives traders via educational campaigns and official IG Live sessions.',
    highlightsId: [
      'Eksekusi program Affiliate & edukasi trading kontrak kripto untuk trader ritel Indonesia',
      'Narasumber IG Live resmi "Tips Cuan di Bityard bersama Ferry" bersama BD Bityard Indonesia',
    ],
    highlightsEn: [
      'Managed official Affiliate outreach and crypto contract trading literacy in Indonesia',
      'Featured speaker on Bityard Indo’s official IG Live session alongside Indonesia BD',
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
      'Managed community dan koordinasi kemitraan strategis antar ekosistem Web3 (termasuk Hidden Gems Capital)',
      'Identifikasi peluang pasar baru, riset kebutuhan klien, serta peluncuran kampanye 5.000 USDC',
    ],
    highlightsEn: [
      'Managed community and coordinated strategic partnerships across Web3 ecosystems (including Hidden Gems Capital)',
      'Identified new markets, assessed client needs, and launched a 5,000 USDC community campaign',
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
      'Mengevaluasi performa instrumen aset, memimpin AMA CFund Asia, dan memetakan tren pasar',
    ],
    highlightsEn: [
      'Analyzed current and historical financial data to inform trading decisions',
      'Evaluated recent financial performance, hosted CFund Asia AMA, and mapped emerging trends',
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
    period: 'Jan 2012 – Jan 2018',
    location: 'Project Meikarta & Operasional IT',
    roleId: 'Supervisor & Coordinator IT Support & Network (Project Leader IT)',
    roleEn: 'Supervisor & IT Support/Network Coordinator (IT Project Leader)',
    category: 'corporate',
    summaryId:
      'Meniti karier di PT. Visionet Data International sebagai Supervisor (2012–2017) hingga Coordinator IT Support & Network di Project Meikarta (Jul 2017–2018), memegang sertifikasi DSN Level III & SPL Toolbox.',
    summaryEn:
      'Progressed at PT. Visionet Data International from Supervisor (2012–2017) to Coordinator of IT Support & Network at Project Meikarta (Jul 2017–2018), holding DSN Level III & SPL Toolbox certifications.',
    highlightsId: [
      'Supervisor operasional IT (2012–2017) & Coordinator IT Support & Network di Project Meikarta (2017–2018)',
      'Koordinasi tim teknis, pembagian tugas, kontrol SLA, serta manajemen proyek IT end-to-end',
    ],
    highlightsEn: [
      'IT Operations Supervisor (2012–2017) and IT Support & Network Coordinator at Project Meikarta (2017–2018)',
      'Led technical teams, milestone tracking, SLA compliance, and end-to-end IT infrastructure rollouts',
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
    id: 'vcgamers-taskon',
    name: 'VCGamers · Plena · TaskOn',
    ticker: 'VCG · PLENA · TASKON',
    categoryId: 'CHVerse Ecosystem & AMA Partner',
    categoryEn: 'CHVerse Ecosystem & AMA Partner',
    descriptionId:
      'Kolaborasi AMA With Dev bersama VCGamers & Plena Wallet (Jul 2023), NGOBRAS Ransverse (Feb 2023), Shilling Contest, serta kampanye 5.000 CHVerse NFT Badge di TaskOn.',
    descriptionEn:
      'AMA With Dev alongside VCGamers & Plena Wallet (Jul 2023), Ransverse NGOBRAS sharing session (Feb 2023), Shilling Contest, and 5,000 CHVerse NFT Badge giveaway on TaskOn.',
  },
  {
    id: 'nftsquare-seapad',
    name: 'NFT Square · SeaPAD · DaoMAKER',
    ticker: 'NFT · LAUNCHPAD',
    categoryId: 'CHVerse Membership & Launchpad',
    categoryEn: 'CHVerse Membership & Launchpad',
    descriptionId:
      'Peluncuran CHVerse Membership NFT bersama NFT Square (Mar 2023) serta sinergi ekosistem launchpad bersama SeaPAD, BSC Station, Kairon Labs, dan DaoMAKER.',
    descriptionEn:
      'Official CHVerse Membership NFT launch with NFT Square (Mar 2023) plus launchpad ecosystem outreach with SeaPAD, BSC Station, Kairon Labs, and DaoMAKER.',
  },
  {
    id: 'bullets-sospawn-rtt',
    name: 'Bullets · Blast Launch · Sospawn',
    ticker: 'BLT · DNY · SOSPAWN · RTT',
    categoryId: 'CHVerse AMA & Partnership',
    categoryEn: 'CHVerse AMA & Partnership',
    descriptionId:
      'Rangkaian AMA & kemitraan CHVerse bersama Bulletswap Finance ($5,000 Bounty, Apr–Mei 2023), Ride The Trend ($1,000, Sep 2023), Sospawn (Nov 2023), Dynasty Coin ($DNY, Jan 2024), dan Blast Launch (Feb 2024).',
    descriptionEn:
      'Official CHVerse AMA & partnership campaigns with Bulletswap Finance ($5,000 Bounty, Apr–May 2023), Ride The Trend ($1,000, Sep 2023), Sospawn (Nov 2023), Dynasty Coin ($DNY, Jan 2024), and Blast Launch (Feb 2024).',
  },
  {
    id: 'beenetwork-techyoung',
    name: 'Bee Network · Tech Young · MDEX',
    ticker: 'BEE · TYC · DEFINA · MDEX',
    categoryId: 'CHVerse Strategic Partner',
    categoryEn: 'CHVerse Strategic Partner',
    descriptionId:
      'Kemitraan resmi CHVerse bersama MDEX (Mei 2021), Cyberpeach (Jun 2021), Defina.finance (Sep 2021), Bee Network (Jul 2023), Alpha Team (Jul 2023), Accumulus Exchange (Sep 2023), dan Tech Young (Sep 2023).',
    descriptionEn:
      'Official CHVerse partnerships with MDEX (May 2021), Cyberpeach (Jun 2021), Defina.finance (Sep 2021), Bee Network (Jul 2023), Alpha Team (Jul 2023), Accumulus Exchange (Sep 2023), and Tech Young (Sep 2023).',
  },
  {
    id: 'taro-moto-turtledex',
    name: 'Taroverse · Motoverse · TurtleDex',
    ticker: 'TARO · MOTO · TTDX',
    categoryId: 'CryptoHunters AMA & Allocation',
    categoryEn: 'CryptoHunters AMA & Allocation',
    descriptionId:
      'Kemitraan alokasi komunitas GameFi & DeFi bersama TurtleDex ($TTDX, Mar 2021), Taroverse (Mar 2022), Motoverse (Sep 2022), NOBI, BKEX, Bitrue & 365rcs.com.',
    descriptionEn:
      'GameFi & DeFi community partnerships with TurtleDex ($TTDX, Mar 2021), Taroverse (Mar 2022), Motoverse (Sep 2022), plus NOBI, BKEX, Bitrue & 365rcs.com AMAs.',
  },
  {
    id: 'bsc-defi-amas',
    name: 'DailySwap · Erebus · Props · ProStarter',
    ticker: 'BSC · DEX · IDO · AMA',
    categoryId: 'CryptoHunters DeFi AMA Archive',
    categoryEn: 'CryptoHunters DeFi AMA Archive',
    descriptionId:
      'Seri AMA komunitas Crypto Hunters bersama proyek DeFi & Launchpad seperti ProStarter (Apr 2021), Props Project (Jun 2021), MoonXBT, Erebus Project, CafeSwap, DailySwap, dan ShibaNovaDEX.',
    descriptionEn:
      'Crypto Hunters community AMA archive featuring ProStarter (Apr 2021), Props Project (Jun 2021), MoonXBT, Erebus Project, CafeSwap, DailySwap, and ShibaNovaDEX.',
  },
  {
    id: 'cardano-aevo-sending',
    name: 'Cardano Spot · Aevo · SendingMe',
    ticker: 'ADA · AEVO · SENDING',
    categoryId: 'CHVerse Social & Derivatives Partner',
    categoryEn: 'CHVerse Social & Derivatives Partner',
    descriptionId:
      'Kolaborasi ekosistem bersama Cardano Spot (news & research hub Cardano), Aevo (decentralized options & perps), SendingMe / Sending Labs (Web3 encrypted messaging), dan BRCDEX (BRC-20 DEX).',
    descriptionEn:
      'Ecosystem collaborations featuring Cardano Spot (Cardano research hub), Aevo (decentralized options & perps), SendingMe / Sending Labs (Web3 messaging), and BRCDEX (BRC-20 DEX).',
  },
  {
    id: 'sandbox-archerswap',
    name: 'The Sandbox · Archerswap · SeaPAD',
    ticker: 'SAND · BOW · SEAPAD',
    categoryId: 'Metaverse & Core Launchpad Partner',
    categoryEn: 'Metaverse & Core Launchpad Partner',
    descriptionId:
      'Aktivasi ekosistem metaverse & DEX bersama The Sandbox (kampanye SAND via Tokocrypto), Archerswap (Core Chain DEX), SeaPAD Launchpad, dan NUSA Finance.',
    descriptionEn:
      'Metaverse & DEX ecosystem activation with The Sandbox (SAND campaign via Tokocrypto), Archerswap (Core Chain DEX), SeaPAD Launchpad, and NUSA Finance.',
  },
  {
    id: 'nusa-laika-inery',
    name: 'NUSA · Laika AI · Inery · Ninneko',
    ticker: 'DEFI · AI · DLT',
    categoryId: 'CHVerse Project Partner',
    categoryEn: 'CHVerse Project Partner',
    descriptionId:
      'Promosi protokol DeFi lintas-chain, Web3 AI, GameFi, dan infrastruktur DLT bersama NUSA Finance, Laika AI, Inery, Ninneko, Ave.ai, SeaFi, dan ArrayFi.',
    descriptionEn:
      'Cross-chain DeFi, Web3 AI, GameFi, and DLT outreach alongside NUSA Finance, Laika AI, Inery, Ninneko, Ave.ai, SeaFi, and ArrayFi.',
  },
  {
    id: 'major-ecosystems',
    name: 'Solana · Avalanche · Aave · IoTeX',
    ticker: 'L1 · DEFI · INFRA',
    categoryId: 'CHVerse Partner Network',
    categoryEn: 'CHVerse Partner Network',
    descriptionId:
      'Jaringan ekosistem global yang terhubung di profil CHVerse Link3: Solana, Avalanche, Aave, PancakeSwap, The Sandbox, IoTeX, Zilliqa, Telos, PlatON, Ballet & NULS AI.',
    descriptionEn:
      'Global ecosystems featured on CHVerse Link3: Solana, Avalanche, Aave, PancakeSwap, The Sandbox, IoTeX, Zilliqa, Telos, PlatON, Ballet & NULS AI.',
  },
  {
    id: 'idrt-hiddengems',
    name: 'IDRT · Hidden Gems · Kommunitas',
    ticker: 'IDRT · VENTURE',
    categoryId: 'Backer, Venture & Stablecoin',
    categoryEn: 'Backer, Venture & Stablecoin',
    descriptionId:
      'Kolaborasi ekosistem lokal & venture partner bersama Rupiah Token (IDRT), Hidden Gems Capital, Kommunitas Official, AToken, BANANO, dan Comrades Crypto.',
    descriptionEn:
      'Local stablecoin & venture collaborations with Rupiah Token (IDRT), Hidden Gems Capital, Kommunitas Official, AToken, BANANO, and Comrades Crypto.',
  },
  {
    id: 'cv-tokens',
    name: 'ARCS · NPCOIN · MOR · 2Key · SOW',
    ticker: 'ARX · SCH · MOR · SOW',
    categoryId: 'CV Token & Coin Partner',
    categoryEn: 'CV Token & Coin Partner',
    descriptionId:
      'Mitra token & koin resmi dalam rekam jejak CV: NPCOIN (SCH Coin), ARCS (ARX), MOR Token, 2Key Token, dan SOW Token untuk aktivasi komunitas Indonesia.',
    descriptionEn:
      'Foundational CV token partners including NPCOIN (SCH Coin), ARCS (ARX), MOR Token, 2Key Token, and SOW Token for Indonesian market growth.',
  },
];

export const CHVERSE_CHANNELS: TelegramChannel[] = [
  {
    id: 'chv-channel',
    name: 'CHVerse Channel',
    focusId: 'Pengumuman resmi, riset proyek & event (@CHVerse)',
    focusEn: 'Official announcements, project research & events (@CHVerse)',
    url: 'https://t.me/CHVerse',
  },
  {
    id: 'chv-ama',
    name: 'CHVerse AMA & Project Archive',
    focusId: 'Kanal khusus kolaborasi AMA proyek & CryptoHunters (@CHVerse_AM)',
    focusEn: 'Dedicated AMA project collaboration & archive channel (@CHVerse_AM)',
    url: 'https://t.me/CHVerse_AM',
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
    focusId: 'Analisis teknikal, TRABAR & manajemen risiko (@CHVerse_Trading)',
    focusEn: 'Technical setups, TRABAR & risk management (@CHVerse_Trading)',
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
  'Professional Cryptocurrency Trader': ['pt-cfund', 'chverse', 'binance', 'okx', 'bybit', 'tokenomy', 'lbank-bd', 'bydfi', 'aevo'],
  'Business Development (Web3, Blockchain & Exchange)': [
    'lbank-bd',
    'bingx-partner',
    'mxc-partner',
    'bullets-finance',
    'bitget-bd',
    'bybit-ambassador',
    'chverse',
    'lbank',
    'bingx',
    'mexc',
    'bitget',
    'bybit',
    'bkex',
    'bitrue',
  ],
  'YouTube & TikTok Content Creator': ['chverse', 'mediakrypto', 'pintu', 'bittime', 'tokenomy', 'bydfi-affiliate'],
  'Financial Market Technical Analysis (85%)': ['pt-cfund', 'lbank-bd', 'chverse', 'binance', 'bybit', 'okx', 'tokenomy', 'aevo'],
  'Project Management & Multi-Project Execution': ['visionet-leader', 'chverse', 'bullets-finance', 'lbank-bd'],
  'Team Communication & Cross-Partner Coordination (80%)': [
    'chverse',
    'lbank-bd',
    'bingx-partner',
    'mxc-partner',
    'bybit-ambassador',
    'visionet-leader',
    'lbank',
    'reku',
  ],
  'Community Manager & Forum Builder (CHVerse)': [
    'chverse',
    'bingx-partner',
    'mxc-partner',
    'bullets-finance',
    'bybit-ambassador',
    'tokocrypto',
    'reku',
    'lbank',
    'nobi',
    'brcdex',
  ],
  'AMA Project Promotion & Hosting': [
    'chverse',
    'lbank-bd',
    'mxc-partner',
    'mediakrypto',
    'lbank',
    'mexc',
    'binance',
    'tokocrypto',
    'reku',
    'bitget',
    'boboo',
    'bitrue',
    'bkex',
    'moonxbt',
    'nobi',
  ],
  'Indonesian – English Translator (Active)': ['chverse', 'mxc-partner', 'mediakrypto', 'lbank', 'boboo'],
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
  {
    id: 'arena-sukma4c',
    name: 'Arena SUKMA4C',
    version: 'PWA · Gamified EdTech',
    categoryId: 'Non-Web3 · EdTech Web & Mobile PWA',
    categoryEn: 'Non-Web3 · EdTech Web & Mobile PWA',
    platforms: 'Web PWA · Android · Parent Monitoring Portal',
    taglineId: 'Petualangan Kisi-Kisi & Latihan Ujian ASAS Kelas 4 SD/MI Berbasis Gamifikasi 3D',
    taglineEn: '3D Gamified Interactive ASAS Exam Adventure & Parent Monitoring Platform for Grade 4',
    descriptionId:
      'Platform latihan ujian ASAS interaktif dengan 14 mata pelajaran, sistem XP per mapel, avatar 3D & podium juara, sinkronisasi Firebase Cloud lintas perangkat, serta Portal Pantau Orang Tua dengan ekspor rapor PDF.',
    descriptionEn:
      'Interactive ASAS exam training platform covering 14 school subjects, XP leaderboards, 3D avatars, cross-device Firebase Cloud sync, and a dedicated Parent Monitoring Portal with downloadable PDF report cards.',
    highlightsId: [
      '14 Mata Pelajaran terstruktur lengkap pembahasan langkah demi langkah & papan peringkat XP',
      'Sinkronisasi real-time lintas domain melalui Firebase Cloud + dukungan mode offline PWA',
      'Portal Pantau Orang Tua terpisah dengan analitik perkembangan belajar & rapor PDF',
    ],
    highlightsEn: [
      '14 structured subjects with step-by-step explanations and real-time XP podium leaderboards',
      'Cross-domain cloud sync via Firebase Cloud alongside installable offline-ready PWA',
      'Dedicated Parent Monitoring Portal with progress analytics and printable PDF reports',
    ],
    techStack: ['React / TypeScript', 'Express / tsx', 'Firebase Cloud', 'PWA', 'Tailwind CSS', '3D Avatars'],
    githubUrl: 'https://github.com/itsmeferry/Arena-SUKMA4C',
  },
  {
    id: 'chverse-drops',
    name: 'CHVerse-Drops',
    version: 'v0.01.1-beta',
    categoryId: 'Web3 · Android Native & Web Companion',
    categoryEn: 'Web3 · Android Native & Web Companion',
    platforms: 'Android APK (Jetpack Compose M3) · Web Companion',
    taglineId: 'Discover · Analyze · Farm · Earn — Ekosistem Kurasi & Penilai Risiko Airdrop Web3',
    taglineEn: 'Discover · Analyze · Farm · Earn — Walletless-First Web3 Airdrop Discovery & Risk Suite',
    descriptionId:
      'Aplikasi Android native (Kotlin + Jetpack Compose Material 3 Expressive) dan pendamping Web untuk riset airdrop Web3 tanpa perlu menghubungkan wallet berisiko, dilengkapi skor Dual Opportunity vs Contract Risk dan pemblokiran input seed/private key di sisi klien.',
    descriptionEn:
      'Native Android (Kotlin + Jetpack Compose M3 Expressive) and React Web companion for walletless-first Web3 airdrop discovery, featuring Dual Opportunity vs. Contract Risk scoring and strict client-side seed/key input blocking.',
    highlightsId: [
      'Arsitektur Walletless-First dengan pemblokiran otomatis input 64-hex key maupun seed phrase',
      'Penilaian ganda Dual Opportunity Score vs Smart Contract Risk & status audit proyek',
      'Pelacak tugas harian (Daily Farming Tracker) tersinkron dengan katalog Firebase Security Rules',
    ],
    highlightsEn: [
      'Walletless-first architecture blocking 64-hex keys and mnemonic phrases on the client',
      'Dual scoring engine weighing farming opportunity against smart-contract risk & audit status',
      'Integrated Daily Farming Task Tracker synced with security-hardened Firebase catalog',
    ],
    techStack: ['Kotlin', 'Jetpack Compose M3', 'React / TypeScript', 'Firebase', 'Web3 Security', 'Material You'],
    githubUrl: 'https://github.com/itsmeferry/CHVerse-Drops',
  },
  {
    id: 'aivyra',
    name: 'AIVYRA',
    version: 'v0.01.1-beta',
    categoryId: 'AI Studio · Android Client & Ktor Backend',
    categoryEn: 'AI Studio · Android Client & Ktor Backend',
    platforms: 'Android (Jetpack Compose) · Kotlin Ktor 3.1 · PostgreSQL 16',
    taglineId: 'Imagine. Create. Automate. — Studio Produksi Video AI Vertikal 9:16 Multi-Agen',
    taglineEn: 'Imagine. Create. Automate. — Multi-Agent 9:16 Vertical AI Video Production Studio',
    descriptionId:
      'Studio produksi video pendek otomatis berbasis 10 Agen AI kanonikal untuk YouTube Shorts, TikTok, Instagram Reels, Facebook Reels, & X; memadukan klien Android Material 3 Expressive dan backend Kotlin/Ktor + PostgreSQL 16 + Flyway dengan gerbang kualitas 90/100.',
    descriptionEn:
      'Automated short-form 9:16 video pipeline orchestrated by 10 canonical AI agents for YouTube Shorts, TikTok, Reels & X, pairing an Android M3 Expressive studio client with a Kotlin/Ktor + PostgreSQL 16 + Flyway DAG backend.',
    highlightsId: [
      'Orkestrasi 10 AI Agent kanonikal untuk riset topik, naskah hook, storyboard, visual & audio 9:16',
      'Quality gate otomatis 90/100 serta DAG checkpointing terpersistensi di PostgreSQL 16 + Flyway',
      'Klien Android Studio modern berbasis Jetpack Compose Material 3 Expressive terhubung API Ktor',
    ],
    highlightsEn: [
      'Orchestrates 10 canonical AI agents covering hooks, scripts, visual storyboards & 9:16 assembly',
      'Automated 90/100 quality threshold and resumable DAG checkpointing via PostgreSQL 16 & Flyway',
      'Native Android Jetpack Compose Material 3 Expressive interface connected to Kotlin Ktor 3.1 API',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Ktor 3.1', 'PostgreSQL 16', 'Flyway', 'Multi-Agent AI'],
    githubUrl: 'https://github.com/itsmeferry/AIVYRA',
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
  highlighted?: boolean;
}

export const FEATURED_VIDEOS: FeaturedVideoItem[] = [
  {
    id: 'vid-cake-staking-trustwallet',
    youtubeId: 'h3jf6n4N4ns',
    titleId: 'Staking CAKE di Trust Wallet Profit Hingga $2 Per Jam Nya Cuy #BukanHYIP',
    titleEn: 'Staking CAKE on Trust Wallet Earning Up to $2/Hour #NotHYIP',
    categoryId: 'Highlight Views Tertinggi · YouTube @itsmefsw',
    categoryEn: 'Top Viewed Highlight · YouTube @itsmefsw',
    thumbnailUrl: '/assets/videos/h3jf6n4N4ns.jpg',
    durationOrTag: 'Top Viewed · CAKE Staking',
    highlighted: true,
  },
  {
    id: 'vid-pancakeswap-farming-pt2',
    youtubeId: 'mY1A0ovHFW4',
    titleId: 'PancakeSwap Farming CAKE Token Profit 1 Jam Hingga $69 Cuy #BukanHYIP #Part-2',
    titleEn: 'PancakeSwap Farming CAKE Token Up to $69/Hour #NotHYIP #Part-2',
    categoryId: 'Highlight Views Tertinggi · YouTube @itsmefsw',
    categoryEn: 'Top Viewed Highlight · YouTube @itsmefsw',
    thumbnailUrl: '/assets/videos/mY1A0ovHFW4.jpg',
    durationOrTag: 'Top Viewed · Farming Pt. 2',
    highlighted: true,
  },
  {
    id: 'vid-chv-btc-analysis',
    youtubeId: 'Kei7cXWlC2Q',
    titleId: 'Live Analisa Market Kripto: What Next Move Bitcoin?',
    titleEn: 'Live Market Analysis with CHVerse: What Next Move Bitcoin?',
    categoryId: 'Analisis Teknikal Live · YouTube CHVerse Official',
    categoryEn: 'Live Technical Analysis · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/Kei7cXWlC2Q.jpg',
    durationOrTag: 'Live Chart Analysis',
  },
  {
    id: 'vid-evo-money-mgmt',
    youtubeId: 'KrX1vTwqixw',
    titleId: 'Evolution Trading Live: Money Management, Psikologi & Screening Altcoin',
    titleEn: 'Evolution Trading Live: Money Management, Trading Psychology & Altcoin Screening',
    categoryId: 'Live Session · Kolaborasi Kurnia Bijaksana (@CHVerse_Trading)',
    categoryEn: 'Live Session · With Kurnia Bijaksana (@CHVerse_Trading)',
    thumbnailUrl: '/assets/videos/KrX1vTwqixw.jpg',
    durationOrTag: 'Live Money Mgmt',
  },
  {
    id: 'vid-chv-trading-101',
    youtubeId: 'zSK-YjdZ5P0',
    titleId: 'Seri Edukasi Trading: Apa Itu Trading & Cara Membaca Peluang Pasar',
    titleEn: 'Trading Education Series: What Is Trading & Reading Market Setups',
    categoryId: 'Edukasi Trading · YouTube CHVerse Official',
    categoryEn: 'Trading Basics · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/zSK-YjdZ5P0.jpg',
    durationOrTag: 'Trading 101 Series',
  },
  {
    id: 'vid-chv-blk-reku',
    youtubeId: 'lYop8uQYUas',
    titleId: 'Bulan Literasi Kripto: Menjadi Investor Bijak & Rebranding Reku',
    titleEn: 'Crypto Literacy Month: Smart Investing Discipline & Reku Rebrand',
    categoryId: 'Literasi Investor · YouTube CHVerse Official',
    categoryEn: 'Investor Literacy · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/lYop8uQYUas.jpg',
    durationOrTag: 'Bappebti / Reku',
  },
  {
    id: 'vid-evo-btc-cycle',
    youtubeId: 'hm2K-c0xItM',
    titleId: 'Bitcoin Annual & 4-Year Cycle — Evolution Trading Live Session',
    titleEn: 'Bitcoin Annual & 4-Year Cycle — Evolution Trading Live Session',
    categoryId: 'Kolaborasi Komunitas · Arsip Link3',
    categoryEn: 'Community Live · Link3 Archive',
    thumbnailUrl: '/assets/videos/hm2K-c0xItM.jpg',
    durationOrTag: 'BTC Cycle Study',
  },
  {
    id: 'vid-obras-blockchain',
    youtubeId: 'HlalBpULwEo',
    titleId: 'OBRAS "Obrolan Santuy": Pro & Kontra Blockchain di Indonesia',
    titleEn: 'OBRAS Talkshow: Blockchain Pros & Cons in Indonesia',
    categoryId: 'Diskusi Web3 · YouTube @itsmefsw',
    categoryEn: 'Web3 Discussion · YouTube @itsmefsw',
    thumbnailUrl: '/assets/videos/HlalBpULwEo.jpg',
    durationOrTag: 'Web3 Talkshow',
  },
  {
    id: 'vid-anti-binary',
    youtubeId: 'ppuVne8NUFY',
    titleId: 'Edukasi Trader: Bahaya & Realita Skema Binary Option',
    titleEn: 'Trader Education: Exposing Binary Option Traps',
    categoryId: 'Edukasi Risk Management · YouTube @itsmefsw',
    categoryEn: 'Risk Literacy · YouTube @itsmefsw',
    thumbnailUrl: '/assets/videos/ppuVne8NUFY.jpg',
    durationOrTag: 'Risk Management',
  },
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
    id: 'vid-chv-crypto-101',
    youtubeId: 'sIiqGYH8ZMk',
    titleId: 'Apa Itu Cryptocurrency? Bg. 1 — Fondasi Aset Kripto untuk Trader Pemula',
    titleEn: 'What Is Cryptocurrency? Pt. 1 — Digital Asset Foundations',
    categoryId: 'Edukasi Kripto · YouTube CHVerse Official',
    categoryEn: 'Crypto 101 · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/sIiqGYH8ZMk.jpg',
    durationOrTag: 'Crypto 101 · Pt.1',
  },
  {
    id: 'vid-chv-crypto-2',
    youtubeId: 'L8nfk9NvzvI',
    titleId: 'Apa Itu Cryptocurrency? Bg. 2 — Cara Kerja Blockchain & Token Ekonomi',
    titleEn: 'What Is Cryptocurrency? Pt. 2 — Blockchain & Token Economy Basics',
    categoryId: 'Edukasi Kripto · YouTube CHVerse Official',
    categoryEn: 'Crypto 101 · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/L8nfk9NvzvI.jpg',
    durationOrTag: 'Crypto 101 · Pt.2',
  },
  {
    id: 'vid-chv-crypto-3',
    youtubeId: 'g3gSm25hfQQ',
    titleId: 'Apa Itu Cryptocurrency? Bg. 3 — Ekosistem Bitcoin, Exchange & Keamanan Aset',
    titleEn: 'What Is Cryptocurrency? Pt. 3 — Bitcoin Ecosystem, Exchanges & Security',
    categoryId: 'Edukasi Kripto · YouTube CHVerse Official',
    categoryEn: 'Crypto 101 · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/g3gSm25hfQQ.jpg',
    durationOrTag: 'Crypto 101 · Pt.3',
  },
  {
    id: 'vid-chv-welcome',
    youtubeId: 'CQ9AhzANLeA',
    titleId: 'Welcome to CHVerse! Ekosistem Kripto, Trading & Peluang Web3',
    titleEn: 'Welcome to CHVerse! Crypto, Trading & Web3 Opportunities',
    categoryId: 'Profil Kanal · YouTube CHVerse Official',
    categoryEn: 'Channel Overview · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/CQ9AhzANLeA.jpg',
    durationOrTag: 'CHVerse Hub',
  },
  {
    id: 'vid-chv-trading-2',
    youtubeId: 'FjUeViF4frs',
    titleId: 'Seri Edukasi Trading Bg. 2: Analisis Grafik & Manajemen Risiko',
    titleEn: 'Trading Education Part 2: Chart Reading & Risk Control',
    categoryId: 'Edukasi Signal & Teknikal · YouTube CHVerse Official',
    categoryEn: 'Technical & Signal Literacy · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/FjUeViF4frs.jpg',
    durationOrTag: 'Trading 101 · Pt.2',
  },
  {
    id: 'vid-chv-trading-3',
    youtubeId: 'AI30XFkk8Cg',
    titleId: 'Seri Edukasi Trading Bg. 3: Psikologi & Eksekusi Trading Disiplin',
    titleEn: 'Trading Education Part 3: Psychology & Disciplined Execution',
    categoryId: 'Edukasi Signal & Teknikal · YouTube CHVerse Official',
    categoryEn: 'Technical & Signal Literacy · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/AI30XFkk8Cg.jpg',
    durationOrTag: 'Trading 101 · Pt.3',
  },
  {
    id: 'vid-chv-inery-ecosystem',
    youtubeId: 'sXqSift4Iyg',
    titleId: 'Review Ekosistem Blockchain Inery: Decentralized Data Management & Web3',
    titleEn: 'Inery Blockchain Ecosystem Review: Decentralized Data Management',
    categoryId: 'Riset Blockchain & Node · YouTube CHVerse Official',
    categoryEn: 'Blockchain Research · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/sXqSift4Iyg.jpg',
    durationOrTag: 'Inery Web3 Review',
  },
  {
    id: 'vid-chv-ninneko-nft',
    youtubeId: '7L3PKJmWAKI',
    titleId: 'Ninneko GameFi & NFT Play-to-Earn Walkthrough Bahasa Indonesia',
    titleEn: 'Ninneko GameFi & NFT Play-to-Earn Indonesian Walkthrough',
    categoryId: 'GameFi & NFT · YouTube CHVerse Official',
    categoryEn: 'GameFi & NFT · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/7L3PKJmWAKI.jpg',
    durationOrTag: 'GameFi Review',
  },
  {
    id: 'vid-chv-avalanche-hub',
    youtubeId: 'UQoLYpgKYvs',
    titleId: 'Social Mining Avalanche Hub: Peluang Kontribusi & Passive Reward Web3',
    titleEn: 'Avalanche Hub Social Mining: Contributor Rewards & Web3 Tasks',
    categoryId: 'Social Mining & DeFi · YouTube CHVerse Official',
    categoryEn: 'Social Mining & DeFi · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/UQoLYpgKYvs.jpg',
    durationOrTag: 'Avalanche Hub',
  },
  {
    id: 'vid-chv-88mph-defi',
    youtubeId: 'txMJ75I58ak',
    titleId: 'Tutorial Yield Farming DeFi 88mph.app: Strategi Fixed-Rate On-Chain',
    titleEn: '88mph.app DeFi Fixed-Rate Yield Farming Tutorial',
    categoryId: 'DeFi Tutorial · YouTube CHVerse Official',
    categoryEn: 'DeFi Tutorial · CHVerse Official YouTube',
    thumbnailUrl: '/assets/videos/txMJ75I58ak.jpg',
    durationOrTag: 'DeFi Yield',
  },
];

export interface TikTokVideoItem {
  id: string;
  titleId: string;
  titleEn: string;
  topicId: string;
  topicEn: string;
  dateLabel: string;
  thumbnailUrl: string;
  url: string;
  tag: string;
}

export const TIKTOK_TRADING_VIDEOS: TikTokVideoItem[] = [
  {
    id: 'tt-sig-sats-317',
    titleId: '$SATS Reach 317.92% Jepeh Brutal — Signal Breakout Execution',
    titleEn: '$SATS Reached +317.92% Target — Signal Breakout Execution',
    topicId: 'TikTok @itsmefsw · Signal Trading +317.92%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +317.92%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_sats.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+317.92% $SATS',
  },
  {
    id: 'tt-sig-bnt-193',
    titleId: '$BNT Reach 193.77% — Eksekusi Swing Breakout Altcoin',
    titleEn: '$BNT Reached +193.77% — Altcoin Swing Breakout Execution',
    topicId: 'TikTok @itsmefsw · Signal Trading +193.77%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +193.77%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_bnt.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+193.77% $BNT',
  },
  {
    id: 'tt-sig-sol-170',
    titleId: '$SOL (SOLANA) Update Profit Sampai +170% Dari Zona Akumulasi',
    titleEn: '$SOL (SOLANA) Profit Update Reaching +170% from Accumulation Zone',
    topicId: 'TikTok @itsmefsw · Signal Trading +170%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +170%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_sol.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+170% $SOL',
  },
  {
    id: 'tt-sig-xrph-116',
    titleId: '$XRPH Reach +116.61% — Chart Signal & Target Realization',
    titleEn: '$XRPH Reached +116.61% — Chart Signal & Target Realization',
    topicId: 'TikTok @itsmefsw · Signal Trading +116.61%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +116.61%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_xrph.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+116.61% $XRPH',
  },
  {
    id: 'tt-sig-ftm-74',
    titleId: '$FTM Reach +74.06% Profit — Structural Breakout Plan',
    titleEn: '$FTM Reached +74.06% Profit — Structural Breakout Plan',
    topicId: 'TikTok @itsmefsw · Signal Trading +74.06%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +74.06%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_ftm.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+74.06% $FTM',
  },
  {
    id: 'tt-sig-tia-62',
    titleId: '$TIA Reach 62.16% & Maximum Profit (2.2K+ Views)',
    titleEn: '$TIA Reached +62.16% & Maximum Profit (2.2K+ Views)',
    topicId: 'TikTok @itsmefsw · Signal Trading +62.16%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +62.16%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_tia.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+62.16% $TIA',
  },
  {
    id: 'tt-sig-cyber-61',
    titleId: '$CYBER Reach +61.18% Profit (1.2K+ Views)',
    titleEn: '$CYBER Reached +61.18% Profit (1.2K+ Views)',
    topicId: 'TikTok @itsmefsw · Signal Trading +61.18%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +61.18%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_cyber.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+61.18% $CYBER',
  },
  {
    id: 'tt-sig-bigtime-58',
    titleId: '$BIGTIME Reach +58.98% — Rounded Bottom Breakout Setup',
    titleEn: '$BIGTIME Reached +58.98% — Rounded Bottom Breakout Setup',
    topicId: 'TikTok @itsmefsw · Signal Trading +58.98%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +58.98%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_bigtime.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+58.98% $BIGTIME',
  },
  {
    id: 'tt-sig-doge-50',
    titleId: '$DOGECOIN Reach +50.77% — Trendline Breakout Execution',
    titleEn: '$DOGECOIN Reached +50.77% — Trendline Breakout Execution',
    topicId: 'TikTok @itsmefsw · Signal Trading +50.77%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +50.77%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_doge.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+50.77% $DOGE',
  },
  {
    id: 'tt-sig-gala-48',
    titleId: '$GALA Reach +48.99% Profit — Chart Setup & Target Hit',
    titleEn: '$GALA Reached +48.99% Profit — Chart Setup & Target Hit',
    topicId: 'TikTok @itsmefsw · Signal Trading +48.99%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +48.99%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_gala.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+48.99% $GALA',
  },
  {
    id: 'tt-sig-op-45',
    titleId: '$OP Reach +45.86% Profit — Layer-2 Breakout Plan',
    titleEn: '$OP Reached +45.86% Profit — Layer-2 Breakout Plan',
    topicId: 'TikTok @itsmefsw · Signal Trading +45.86%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +45.86%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_op.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+45.86% $OP',
  },
  {
    id: 'tt-sig-loom-40',
    titleId: '$LOOM Reach +40.87% Profit — Spot Continuation Target',
    titleEn: '$LOOM Reached +40.87% Profit — Spot Continuation Target',
    topicId: 'TikTok @itsmefsw · Signal Trading +40.87%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +40.87%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_loom.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+40.87% $LOOM',
  },
  {
    id: 'tt-sig-caw-40',
    titleId: '$CAW Reach +40.55% Profit — High-Volatility Scalp Recap',
    titleEn: '$CAW Reached +40.55% Profit — High-Volatility Scalp Recap',
    topicId: 'TikTok @itsmefsw · Signal Trading +40.55%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +40.55%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_caw.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+40.55% $CAW',
  },
  {
    id: 'tt-sig-ton-37',
    titleId: '$TON Reach +37.24% Profit — Clean Fibonacci Target',
    titleEn: '$TON Reached +37.24% Profit — Clean Fibonacci Target',
    topicId: 'TikTok @itsmefsw · Signal Trading +37.24%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +37.24%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_ton.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+37.24% $TON',
  },
  {
    id: 'tt-sig-arb-34',
    titleId: '$ARB Reach +34.93% Profit — Arbitrum Swing Setup',
    titleEn: '$ARB Reached +34.93% Profit — Arbitrum Swing Setup',
    topicId: 'TikTok @itsmefsw · Signal Trading +34.93%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +34.93%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_arb.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+34.93% $ARB',
  },
  {
    id: 'tt-sig-neo-27',
    titleId: '$NEO Reach +27.29% (Altseason) — Falling Wedge Breakout',
    titleEn: '$NEO Reached +27.29% (Altseason) — Falling Wedge Breakout',
    topicId: 'TikTok @itsmefsw · Signal Trading +27.29%',
    topicEn: 'TikTok @itsmefsw · Signal Trading +27.29%',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_neo.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '+27.29% $NEO',
  },
  {
    id: 'tt-sig-dot-short',
    titleId: '$DOT Plan Short Reach 18.32% With Leverage — Futures Short',
    titleEn: '$DOT Short Plan Reached 18.32% With Leverage — Futures Short',
    topicId: 'TikTok @itsmefsw · Signal Futures Short',
    topicEn: 'TikTok @itsmefsw · Futures Short Signal',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_dot.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: 'Short $DOT',
  },
  {
    id: 'tt-sig-eth-complete',
    titleId: '$ETH Completed Plan & Maximum Profit — 4H Breakout Target',
    titleEn: '$ETH Completed Plan & Maximum Profit — 4H Breakout Target',
    topicId: 'TikTok @itsmefsw · Completed Setup',
    topicEn: 'TikTok @itsmefsw · Completed Setup',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_eth.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '$ETH Complete',
  },
  {
    id: 'tt-sig-sand-max',
    titleId: '$SAND New Plan Maximum Take Profit — Breakout Structure',
    titleEn: '$SAND New Plan Maximum Take Profit — Breakout Structure',
    topicId: 'TikTok @itsmefsw · Signal Trading',
    topicEn: 'TikTok @itsmefsw · Signal Trading',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_sand.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '$SAND Max TP',
  },
  {
    id: 'tt-sig-fil-plan',
    titleId: '$FIL Nice Plan From Entry (+25.13% Initial Continuation)',
    titleEn: '$FIL Nice Plan from Entry (+25.13% Initial Continuation)',
    topicId: 'TikTok @itsmefsw · Signal Trading',
    topicEn: 'TikTok @itsmefsw · Signal Trading',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_fil.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '$FIL Plan',
  },
  {
    id: 'tt-sig-ant-flag',
    titleId: 'Perfect Bull Flag $ANT (+16.35% Continuation Breakout)',
    titleEn: 'Perfect Bull Flag $ANT (+16.35% Continuation Breakout)',
    topicId: 'TikTok @itsmefsw · Chart Pattern Setup',
    topicEn: 'TikTok @itsmefsw · Chart Pattern Setup',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_ant.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: 'Bull Flag $ANT',
  },
  {
    id: 'tt-sig-sandbox-max',
    titleId: '$SANDBOX Profit Maximum — Metaverse Swing Signal Hit',
    titleEn: '$SANDBOX Maximum Profit — Metaverse Swing Signal Hit',
    topicId: 'TikTok @itsmefsw · Signal Trading',
    topicEn: 'TikTok @itsmefsw · Signal Trading',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_sandbox.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '$SAND Profit',
  },
  {
    id: 'tt-sig-flm-max',
    titleId: '$FLM Max Take Profit — Full Impulse Target Reached',
    titleEn: '$FLM Max Take Profit — Full Impulse Target Reached',
    topicId: 'TikTok @itsmefsw · Signal Trading',
    topicEn: 'TikTok @itsmefsw · Signal Trading',
    dateLabel: 'TikTok Signal',
    thumbnailUrl: '/assets/videos/tt_tk_flm.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: '$FLM Max TP',
  },
  {
    id: 'tt-market-vlog-reel',
    titleId: 'Video Edukasi & Opini Market Trader Kripto Langsung (@itsmefsw)',
    titleEn: 'Direct Crypto Trader Education & Market Opinion Reel (@itsmefsw)',
    topicId: 'TikTok @itsmefsw · Creator Commentary',
    topicEn: 'TikTok @itsmefsw · Creator Commentary',
    dateLabel: 'TikTok Edu',
    thumbnailUrl: '/assets/videos/tt_tk_vlog.jpg',
    url: 'https://www.tiktok.com/@itsmefsw',
    tag: 'TikTok Edu',
  },
  {
    id: 'tt-what-is-trading',
    titleId: 'Apa Itu Trading? Mengupas Konsep Dasar & Peluang Keuntungan',
    titleEn: 'What Is Trading? Breaking Down Core Concepts & Market Opportunities',
    topicId: 'TikTok @itsmefsw · Edukasi Trading',
    topicEn: 'TikTok @itsmefsw · Trading Basics',
    dateLabel: '25 Agu 2023',
    thumbnailUrl: '/assets/videos/zSK-YjdZ5P0.jpg',
    url: 'https://vt.tiktok.com/ZSLGoVC7j/',
    tag: 'TikTok Trading',
  },
  {
    id: 'tt-what-is-crypto',
    titleId: 'Apa Itu Cryptocurrency? Pelajari Dasar-Dasarnya dalam Waktu Singkat',
    titleEn: 'What Is Cryptocurrency? Quick Guide to Digital Asset Fundamentals',
    topicId: 'TikTok @itsmefsw · Literasi Kripto',
    topicEn: 'TikTok @itsmefsw · Crypto Literacy',
    dateLabel: '23 Agu 2023',
    thumbnailUrl: '/assets/videos/tt_chverse_2813.jpg',
    url: 'https://vt.tiktok.com/ZSLG1sqmy/',
    tag: 'TikTok Crypto 101',
  },
  {
    id: 'tt-chverse-2026-reel',
    titleId: 'Klip Trading, Outlook Pasar & Aktivitas Komunitas (@itsmefsw)',
    titleEn: 'Latest Trading Clip, Market Outlook & Community Reel (@itsmefsw)',
    topicId: 'TikTok @itsmefsw · Konten Trading',
    topicEn: 'TikTok @itsmefsw · Trading Content',
    dateLabel: '16 Jan 2026',
    thumbnailUrl: '/assets/videos/tt_chverse_2585.jpg',
    url: 'https://vt.tiktok.com/ZSHoAtaDcFQtL-gVq82/',
    tag: 'TikTok Latest',
  },
  {
    id: 'tt-chverse-market-clip',
    titleId: 'Klip Singkat Diskusi Pasar Kripto & Peluang Ekosistem Web3',
    titleEn: 'Short-Form Crypto Market Commentary & Web3 Ecosystem Spotlight',
    topicId: 'TikTok @itsmefsw · Short Market Clip',
    topicEn: 'TikTok @itsmefsw · Short Market Clip',
    dateLabel: '21 Jul 2023',
    thumbnailUrl: '/assets/videos/Kei7cXWlC2Q.jpg',
    url: 'https://vt.tiktok.com/ZSLmH8pyg/',
    tag: 'TikTok Insights',
  },
  {
    id: 'tt-community-giveaway',
    titleId: 'Konten Komunitas Trader CHVerse & Apresiasi Follower TikTok',
    titleEn: 'CHVerse Trader Community Reel & TikTok Follower Appreciation',
    topicId: 'TikTok @itsmefsw · Aktivasi Komunitas',
    topicEn: 'TikTok @itsmefsw · Community Engagement',
    dateLabel: '23 Nov 2022',
    thumbnailUrl: '/assets/videos/CQ9AhzANLeA.jpg',
    url: 'https://vt.tiktok.com/ZSRosnw5p/',
    tag: 'TikTok Community',
  },
];

export interface SignalTradingSetupItem {
  id: string;
  pair: string;
  direction: 'LONG' | 'SHORT' | 'OUTLOOK';
  timeframe: string;
  dateLabel: string;
  titleId: string;
  titleEn: string;
  noteId: string;
  noteEn: string;
  chartImageUrl: string;
  telegramUrl: string;
}

export const SIGNAL_TRADING_SETUPS: SignalTradingSetupItem[] = [
  {
    id: 'sig-btc-breakout-2023',
    pair: 'BTC/USDT',
    direction: 'OUTLOOK',
    timeframe: '1D · Binance',
    dateLabel: '14 Jan 2023',
    titleId: '$BTC Update Plan: Breakout Falling Wedge & Target Zona Penting',
    titleEn: '$BTC Update Plan: Daily Falling Wedge Breakout & Key Zones',
    noteId:
      'Publikasi chart TradingView (fsurya1992): pemetaan keluarnya BTC dari tren turun jangka panjang beserta skenario retest dan target area penting.',
    noteEn:
      'Published TradingView setup (fsurya1992): tracking BTC’s structural breakout above the descending channel and multi-stage target levels.',
    chartImageUrl: '/assets/videos/signal_10658.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10658',
  },
  {
    id: 'sig-theta-before-after',
    pair: 'THETA/USDT PERP',
    direction: 'LONG',
    timeframe: '15m · Binance Futures',
    dateLabel: '21 Apr 2022',
    titleId: 'Before / After Signal $THETA VIP MTI (Triangle Breakout Pump)',
    titleEn: 'Before / After VIP MTI Signal: $THETA Perpetual Breakout',
    noteId:
      'Dokumentasi hasil eksekusi signal $THETA Futures yang mencapai target $3.536 setelah breakout struktur triangle di kisaran $3.350.',
    noteEn:
      'Before/after VIP MTI Futures trade execution hitting the $3.536 target directly after the $3.350 ascending triangle breakout.',
    chartImageUrl: '/assets/videos/signal_10325.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10325',
  },
  {
    id: 'sig-ogn-scalp-long',
    pair: 'OGN/USDT',
    direction: 'LONG',
    timeframe: '15m · Scalp Plan',
    dateLabel: '21 Apr 2022',
    titleId: '$OGN Scalp Long Falling Wedge: Entry 0.6349 · SL 0.6152 · TP 0.7451',
    titleEn: '$OGN 15m Falling Wedge Long: Entry 0.6349 · SL 0.6152 · TP 0.7451',
    noteId:
      'Signal breakout falling wedge jangka pendek pada $OGN/USDT disertai retest limit area $0.6224, batas invalidasi Stop Loss di $0.6152, dan TP terdekat $0.7451.',
    noteEn:
      '15-minute falling wedge breakout plan on $OGN/USDT with clear retest entry around $0.6224, tight SL at $0.6152, and initial target at $0.7451.',
    chartImageUrl: '/assets/videos/sig_chverse_trading_10316.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10316',
  },
  {
    id: 'sig-btc-scalp-long',
    pair: 'BTC/USDT PERP',
    direction: 'LONG',
    timeframe: '15m · Scalping',
    dateLabel: '20 Apr 2022',
    titleId: '$BTC Scalping Long Plan: Entry 41.200–41.300 · SL < 41.170',
    titleEn: '$BTC 15m Scalping Long: Entry 41,200–41,300 · Tight SL < 41,170',
    noteId:
      'Setup scalping simetris dengan rasio Risk-to-Reward tinggi: entry limit terukur di support wave E ($41.2K–$41.3K) dengan target di atas $42.2K.',
    noteEn:
      'High Risk-to-Reward symmetrical triangle scalp setup targeting $42.2K+ from tight $41.2K–$41.3K wave-E support.',
    chartImageUrl: '/assets/videos/signal_10300.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10300',
  },
  {
    id: 'sig-btc-scalp-short',
    pair: 'BTC/USDT',
    direction: 'SHORT',
    timeframe: 'Intraday · Scalping',
    dateLabel: '10 Apr 2022',
    titleId: '$BTC Scalping Short Plan: Area Jual 43.000–43.200 · SL 43.500',
    titleEn: '$BTC Scalping Short: Supply Zone 43,000–43,200 · SL 43,500',
    noteId:
      'Setup counter-trend intraday di area supply resistance $43K–$43.2K dengan batas invalidasi ketat di $43.5K.',
    noteEn:
      'Intraday counter-trend short setup at the $43K–$43.2K supply zone with strict invalidation above $43.5K.',
    chartImageUrl: '/assets/videos/signal_10066.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10066',
  },
  {
    id: 'sig-wrx-completed-spot',
    pair: 'WRX/USDT',
    direction: 'LONG',
    timeframe: '4H · Spot Swing',
    dateLabel: '4 Apr 2022',
    titleId: 'Completed Signal Spot $WRXUSDT: Profit Tembus +50.76% (0.55 → 0.831)',
    titleEn: 'Completed Spot Signal $WRXUSDT: +50.76% Target Hit (0.55 → 0.831)',
    noteId:
      'Rekam eksekusi signal spot tanpa leverage dari area akumulasi $0.550–$0.580 setelah breakout tren turun menuju target akhir $0.831 (+50.76%).',
    noteEn:
      'Spot-only execution from the $0.550–$0.580 wedge breakout accumulation zone reaching the full $0.831 profit target (+50.76%).',
    chartImageUrl: '/assets/videos/sig_chverse_trading_10036.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10036',
  },
  {
    id: 'sig-doge-scalp-long',
    pair: 'DOGE/USDT PERP',
    direction: 'LONG',
    timeframe: 'Intraday · Scalping',
    dateLabel: '2 Apr 2022',
    titleId: '$DOGE Scalp Long Plan: Lengkap Area Entry, TP & Stop-Loss',
    titleEn: '$DOGE Scalp Long Plan: Defined Entry, TP & Stop-Loss',
    noteId:
      'Signal scalping altcoin dengan manajemen risiko penuh (Entry, Take Profit bertahap, serta Stop Loss jelas) yang dipublikasikan untuk komunitas.',
    noteEn:
      'Actionable altcoin scalping signal shared with full Entry, staged Take-Profit, and Stop-Loss parameters.',
    chartImageUrl: '/assets/videos/signal_10027.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/10027',
  },
  {
    id: 'sig-avax-scalp-long',
    pair: 'AVAX/USDT PERP',
    direction: 'LONG',
    timeframe: '1H · Futures Scalp',
    dateLabel: '30 Mar 2022',
    titleId: '$AVAX Perpetual Long: Entry 91.60 · SL 90.09 · Multi-TP hingga 103.56',
    titleEn: '$AVAX Perpetual Long: Entry 91.60 · SL 90.09 · Multi-TP up to 103.56',
    noteId:
      'Rencana scalp futures pada struktur konsolidasi $AVAX dengan 3 level Take Profit terstruktur ($96.17, $98.99, $103.56) dan Stop Loss terukur.',
    noteEn:
      'Structured futures scalp plan on $AVAX mapping three incremental Take-Profit zones ($96.17, $98.99, $103.56) with tight SL discipline.',
    chartImageUrl: '/assets/videos/sig_chverse_trading_9895.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/9895',
  },
  {
    id: 'sig-c98-swing-spot',
    pair: 'C98/USDT',
    direction: 'LONG',
    timeframe: '1D · Spot Swing',
    dateLabel: '30 Mar 2022',
    titleId: '$C98 Outlook Spot & Swing Breakout Descending Channel (Invalid < $1.10)',
    titleEn: '$C98 1D Spot Swing: Descending Channel Breakout (Invalid < $1.10)',
    noteId:
      'Pemetaan swing jangka menengah setelah penembusan garis tren turun sejak 2021 pada $C98 dengan titik invalidasi ketat jika candle daily ditutup di bawah $1.10.',
    noteEn:
      'Multi-month swing setup capturing $C98’s daily descending channel breakout with strict daily-close invalidation below $1.10.',
    chartImageUrl: '/assets/videos/sig_chverse_trading_9887.jpg',
    telegramUrl: 'https://t.me/CHVerse_Trading/9887',
  },
  {
    id: 'sig-cakebnb-swing-tp2',
    pair: 'CAKE/BNB',
    direction: 'LONG',
    timeframe: '4H · Binance',
    dateLabel: '10 Okt 2020',
    titleId: 'TP 2 Done $CAKE/BNB (+30.94% Breakout dari Area Beli 0.018–0.019)',
    titleEn: 'TP 2 Hit $CAKE/BNB (+30.94% Gain from 0.018–0.019 Buy Zone)',
    noteId:
      'Bukti realisasi publikasi TradingView fsurya1992: $CAKE/BNB menembus TP 1 (0.02182) dan menyentuh penuh TP 2 (0.02805) dalam 3 hari.',
    noteEn:
      'Verified TradingView follow-up (fsurya1992): $CAKE/BNB cleared TP1 (0.02182) and hit full TP2 (0.02805) within three days.',
    chartImageUrl: '/assets/videos/tv_5WIAIcAH.png',
    telegramUrl: 'https://t.me/CHVerse/77',
  },
  {
    id: 'sig-tenidr-swing',
    pair: 'TEN/IDR',
    direction: 'LONG',
    timeframe: '4H · Tokenomy / Indodax',
    dateLabel: '13 Okt 2020',
    titleId: 'Swing Trade $TEN/IDR: Breakout Trendline Menuju Target 493 & 550',
    titleEn: '$TEN/IDR 4H Swing Setup: Downtrend Breakout Targeting 493 & 550',
    noteId:
      'Publikasi setup aset lokal Tokenomy ($TEN/IDR) pasca breakout tren turun empat bulan dengan proyeksi target berjenjang ke Rp493 dan Rp550.',
    noteEn:
      'Published local Indonesian exchange setup on Tokenomy ($TEN/IDR) targeting Rp493 and Rp550 upon clearing a 4-month trendline.',
    chartImageUrl: '/assets/videos/tv_4yJPDWVe.png',
    telegramUrl: 'https://t.me/CHVerse/88',
  },
];

export interface AffiliateProofShot {
  label: string;
  imageUrl: string;
}

export interface AffiliateVolumeRecord {
  id: string;
  exchangeId: string;
  exchangeName: string;
  roleLabel: string;
  volumeDisplay: string;
  volumeSubId: string;
  volumeSubEn: string;
  commissionDisplay: string;
  referralsDisplay: string;
  breakdownId: string;
  breakdownEn: string;
  primaryProofUrl: string;
  proofShots: AffiliateProofShot[];
}

export const AFFILIATE_VOLUME_SUMMARY = {
  totalTrackedVolumeUsdt: '$90.83M+ USDT',
  totalReferralsAndInvitees: '10,649+',
  verifiedExchangesCount: 6,
};

export const AFFILIATE_TRADING_VOLUMES: AffiliateVolumeRecord[] = [
  {
    id: 'vol-bybit',
    exchangeId: 'bybit',
    exchangeName: 'Bybit Affiliates',
    roleLabel: 'Account: Ferry Surya Windy Fsw',
    volumeDisplay: '41,782,701 USDT',
    volumeSubId: 'All-time affiliate trading volume (Perpetual & Spot)',
    volumeSubEn: 'All-time affiliate trading volume (Perpetual & Spot)',
    commissionDisplay: '6,312 USDT',
    referralsDisplay: '114 Active Traders',
    breakdownId: '100% Non-TradFi Perpetual volume terverifikasi langsung di dashboard Bybit Affiliates.',
    breakdownEn: '100% Non-TradFi Perpetual trading volume verified from Bybit Affiliates overview.',
    primaryProofUrl: '/assets/volumes/bybit.jpg',
    proofShots: [{ label: 'Bybit Overview', imageUrl: '/assets/volumes/bybit.jpg' }],
  },
  {
    id: 'vol-binance',
    exchangeId: 'binance',
    exchangeName: 'Binance Affiliates',
    roleLabel: 'All Accounts · Spot · Futures',
    volumeDisplay: '37,538,453.88 USDT',
    volumeSubId: '≈ Rp689,28 Miliar (All-Time Volume)',
    volumeSubEn: '≈ IDR 689.28B (All-Time Volume)',
    commissionDisplay: '$7,327.64 USD',
    referralsDisplay: '813 Referrals (296 Traded)',
    breakdownId: 'Spot: 13.677.341 USDT ($5.357,56 komisi) · Futures: 23.861.112 USDT ($1.970,08 komisi) · 363 Deposited.',
    breakdownEn: 'Spot: 13,677,341 USDT ($5,357.56 comm) · Futures: 23,861,112 USDT ($1,970.08 comm) · 363 Deposited.',
    primaryProofUrl: '/assets/volumes/binance_2.jpg',
    proofShots: [
      { label: 'All Accounts', imageUrl: '/assets/volumes/binance_2.jpg' },
      { label: 'Spot', imageUrl: '/assets/volumes/binance_1.jpg' },
      { label: 'Futures', imageUrl: '/assets/volumes/binance_3.jpg' },
    ],
  },
  {
    id: 'vol-okx',
    exchangeId: 'okx',
    exchangeName: 'OKX Affiliates',
    roleLabel: 'All Instruments · All Time',
    volumeDisplay: '10,286,690.27 USDT',
    volumeSubId: 'Total deposit afiliasi 724.953,87 USDT',
    volumeSubEn: 'Total affiliate deposits 724,953.87 USDT',
    commissionDisplay: '1,469.33 USDT',
    referralsDisplay: '1,377 Invitees (561 Traders)',
    breakdownId: '567 First-time traders dengan total deposit 724.953,87 USDT terverifikasi di OKX Affiliate Hub.',
    breakdownEn: '567 first-time traders and 724,953.87 USDT in deposits verified on OKX Affiliate Statistics.',
    primaryProofUrl: '/assets/volumes/okx.jpg',
    proofShots: [{ label: 'OKX Statistics', imageUrl: '/assets/volumes/okx.jpg' }],
  },
  {
    id: 'vol-bitget',
    exchangeId: 'bitget',
    exchangeName: 'Bitget Partner',
    roleLabel: 'Channel Commission & Contract Volume',
    volumeDisplay: '1,223,263.87 USDT',
    volumeSubId: 'Contract Deposit 28.018,92 USDT · Net Deposit 15.016,89 USDT',
    volumeSubEn: 'Contract Deposit 28,018.92 USDT · Net Deposit 15,016.89 USDT',
    commissionDisplay: '332.57 USDT',
    referralsDisplay: '692.00 USDT Total Fee',
    breakdownId: 'Total deposit 15.667,92 USDT serta contract net deposit 13.852,34 USDT dari laporan mitra Bitget.',
    breakdownEn: '15,667.92 USDT total deposit and 13,852.34 USDT contract net deposit from Bitget partner reports.',
    primaryProofUrl: '/assets/volumes/bitget.jpg',
    proofShots: [{ label: 'Bitget Report', imageUrl: '/assets/volumes/bitget.jpg' }],
  },
  {
    id: 'vol-pintu',
    exchangeId: 'pintu',
    exchangeName: 'PINTU Referral Tier',
    roleLabel: '3-Level Referral Network (Sejak 2020)',
    volumeDisplay: '8,227 Network Invitees',
    volumeSubId: 'Lv1: 513 · Lv2: 621 · Lv3: 7.093 pengguna terdaftar',
    volumeSubEn: 'Lv1: 513 · Lv2: 621 · Lv3: 7,093 invited users',
    commissionDisplay: 'Rp 22.676.950',
    referralsDisplay: 'Pintu Spot · Pro Spot · Futures',
    breakdownId: 'Komisi teman Rp22,66 Juta tersebar di Pintu App (Rp18,60 Juta), Futures (Rp3,39 Juta) & Pro Spot (Rp656K).',
    breakdownEn: 'IDR 22.66M friend commissions spanning Pintu App (IDR 18.60M), Futures (IDR 3.39M), and Pro Spot (IDR 656K).',
    primaryProofUrl: '/assets/volumes/pintu_2.jpg',
    proofShots: [
      { label: 'Commissions', imageUrl: '/assets/volumes/pintu_2.jpg' },
      { label: 'Friend List', imageUrl: '/assets/volumes/pintu_1.jpg' },
    ],
  },
  {
    id: 'vol-mexc',
    exchangeId: 'mexc',
    exchangeName: 'MEXC Affiliate',
    roleLabel: 'Invite Code: 13CoM',
    volumeDisplay: '116 Referred Traders',
    volumeSubId: 'Partisipan Spot & Futures aktif dengan kode 13CoM',
    volumeSubEn: 'Active Spot & Futures traders onboarded via code 13CoM',
    commissionDisplay: '152.31 USDT',
    referralsDisplay: 'Spot 68.42 · Futures 83.89 USDT',
    breakdownId: 'Akumulasi komisi perdagangan Spot (68,42 USDT) dan Futures (83,89 USDT) di MEXC Affiliate Dashboard.',
    breakdownEn: 'Accumulated Spot (68.42 USDT) and Futures (83.89 USDT) affiliate commissions on MEXC Dashboard.',
    primaryProofUrl: '/assets/volumes/mxc.jpg',
    proofShots: [{ label: 'MEXC Dashboard', imageUrl: '/assets/volumes/mxc.jpg' }],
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
  {
    id: 'poster-vcgamers-nft-2023',
    titleId: 'VCGamers × CHVerse Official Limited Edition NFT Partnership',
    titleEn: 'VCGamers × CHVerse Official Limited Edition NFT Partnership',
    partner: 'VCGamers',
    dateLabel: '10 Jul 2023',
    posterUrl: '/assets/posters/coop_vcgamers_nft.jpg',
    linkUrl: 'https://t.me/CHVerse/2495',
    highlight: 'NFT Partnership',
  },
  {
    id: 'poster-bkex-ama',
    titleId: 'Official AMA Crypto Hunters × BKEX Global Exchange',
    titleEn: 'Official Crypto Hunters × BKEX Global Exchange AMA',
    partner: 'BKEX Exchange',
    dateLabel: '24 Agu 2022',
    posterUrl: '/assets/posters/ama_bkex.jpg',
    linkUrl: 'https://t.me/CHVerse/1778',
    highlight: 'Global AMA',
  },
  {
    id: 'poster-tokocrypto-1500',
    titleId: 'Tokocrypto × Crypto Hunters Bagi-Bagi Airdrop 1.500 TKO',
    titleEn: 'Tokocrypto × Crypto Hunters 1,500 TKO Community Airdrop',
    partner: 'Tokocrypto',
    dateLabel: '18 Okt 2021',
    posterUrl: '/assets/posters/coop_tko_1500.jpg',
    linkUrl: 'https://t.me/CHVerse/1120',
    highlight: '1.500 TKO',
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
    value: '60+',
    labelId: 'Total Sesi AMA, TRABAR & Live Exchange',
    labelEn: 'Total AMAs, TRABAR & Live Sessions',
    detailId: '35+ LBank · 16 Ep. TRABAS · 6+ Tokenomy · Binance',
    detailEn: '35+ LBank · 16 TRABAS Ep. · 6+ Tokenomy · Binance',
  },
  {
    id: 'chverse-hub',
    value: '40+',
    labelId: 'Partner Proyek Web3 & Exchange',
    labelEn: 'Web3 & Exchange Project Partners',
    detailId: '16 exchange resmi & puluhan kolaborasi token',
    detailEn: '16 official exchanges & token ecosystems',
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
    tag: 'Binance Live · LBank TRABAS · OKX · Bybit',
    metric: '16 Exchange',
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


