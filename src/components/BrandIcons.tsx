import React from 'react';

interface IconProps {
  className?: string;
}

export const TelegramIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#26A5E4" />
    <path
      d="M17.4 7.3L15.3 17.2C15.14 17.9 14.72 18.07 14.13 17.74L10.9 15.36L9.34 16.86C9.17 17.03 9.02 17.18 8.69 17.18L8.92 13.89L14.91 8.48C15.17 8.25 14.85 8.12 14.51 8.35L7.11 13.01L3.92 12.01C3.23 11.79 3.21 11.32 4.06 10.99L16.52 6.19C17.1 5.98 17.6 6.33 17.4 7.3Z"
      fill="white"
    />
  </svg>
);

export const XTwitterIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#0F1419" />
    <path
      d="M16.99 5.5H19.44L14.09 11.61L20.38 19.93H15.45L11.59 14.88L7.17 19.93H4.72L10.44 13.39L4.41 5.5H9.46L12.95 10.12L16.99 5.5ZM16.13 18.47H17.49L8.72 6.89H7.26L16.13 18.47Z"
      fill="white"
    />
  </svg>
);

export const TikTokIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#010101" />
    <path
      d="M16.6 8.35C15.65 7.73 14.98 6.72 14.83 5.55H12.55V14.32C12.53 15.39 11.67 16.25 10.6 16.25C9.52 16.25 8.65 15.38 8.65 14.3C8.65 13.22 9.52 12.35 10.6 12.35C10.8 12.35 11 12.38 11.18 12.44V10.11C10.99 10.08 10.8 10.07 10.6 10.07C8.26 10.07 6.37 11.96 6.37 14.3C6.37 16.64 8.26 18.53 10.6 18.53C12.94 18.53 14.83 16.64 14.83 14.3V9.82C15.72 10.46 16.81 10.84 18 10.84V8.57C17.49 8.57 17.02 8.49 16.6 8.35Z"
      fill="white"
    />
    <path
      d="M16.6 8.35C15.65 7.73 14.98 6.72 14.83 5.55H14.23C14.39 6.67 15.05 7.64 15.98 8.25C16.38 8.49 16.84 8.62 17.34 8.64V8.57C17.08 8.53 16.83 8.45 16.6 8.35Z"
      fill="#25F4EE"
    />
    <path
      d="M12.55 10.11V14.32C12.53 15.39 11.67 16.25 10.6 16.25C10.22 16.25 9.87 16.14 9.57 15.95C9.93 16.33 10.44 16.57 11.01 16.57C12.08 16.57 12.94 15.71 12.96 14.64V5.87H14.83V5.55H12.55V10.11Z"
      fill="#FE2C55"
    />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ig-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FD5949" />
        <stop offset="50%" stopColor="#D6249F" />
        <stop offset="100%" stopColor="#285AEB" />
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
    <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" stroke="white" strokeWidth="1.7" />
    <circle cx="12" cy="12" r="3.1" stroke="white" strokeWidth="1.7" />
    <circle cx="16.1" cy="7.9" r="0.95" fill="white" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="5" fill="#0A66C2" />
    <path
      d="M7.6 9.8H5.1V18H7.6V9.8ZM6.35 5.8C5.53 5.8 4.9 6.45 4.9 7.25C4.9 8.05 5.53 8.7 6.35 8.7C7.17 8.7 7.8 8.05 7.8 7.25C7.8 6.45 7.17 5.8 6.35 5.8ZM18.8 13.1C18.8 10.7 17.5 9.5 15.7 9.5C14.3 9.5 13.6 10.25 13.25 10.8V9.8H10.85C10.88 10.55 10.85 18 10.85 18H13.25V13.45C13.25 13.2 13.27 12.95 13.35 12.77C13.55 12.27 14 11.75 14.8 11.75C15.83 11.75 16.35 12.53 16.35 13.68V18H18.8V13.1Z"
      fill="white"
    />
  </svg>
);

export const MediumIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#18181B" />
    <ellipse cx="7.4" cy="12" rx="3.4" ry="3.7" fill="white" />
    <ellipse cx="13.5" cy="12" rx="1.7" ry="3.4" fill="white" />
    <ellipse cx="17.2" cy="12" rx="0.85" ry="3.0" fill="white" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path
      d="M15.8 12.7L16.3 9.4H13.1V7.2C13.1 6.3 13.55 5.42 15 5.42H16.45V2.6C16.45 2.6 15.13 2.38 13.86 2.38C11.22 2.38 9.5 3.98 9.5 6.88V9.4H6.6V12.7H9.5V20.9C10.1 21 10.72 21.05 11.35 21.05C11.98 21.05 12.6 21 13.1 20.9V12.7H15.8Z"
      fill="white"
    />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0000" />
    <path d="M10 9.1L15.6 12L10 14.9V9.1Z" fill="white" />
  </svg>
);

export const Link3Icon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#0B0F17" />
    <path
      d="M7.5 6.5V15.5H12.5M14.2 8.2H17.5C18.3 8.2 18.8 8.7 18.8 9.4C18.8 10.1 18.3 10.6 17.5 10.6H15.2H17.6C18.4 10.6 19 11.1 19 11.9C19 12.7 18.4 13.2 17.6 13.2H14.2"
      stroke="#00E599"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GitHubIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#24292F" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 4.5C7.857 4.5 4.5 7.857 4.5 12C4.5 15.315 6.649 18.128 9.629 19.12C10.004 19.188 10.141 18.957 10.141 18.758C10.141 18.58 10.135 18.108 10.131 17.482C8.045 17.935 7.605 16.476 7.605 16.476C7.264 15.609 6.772 15.378 6.772 15.378C6.091 14.913 6.824 14.922 6.824 14.922C7.577 14.975 7.973 15.695 7.973 15.695C8.642 16.841 9.729 16.51 10.155 16.318C10.223 15.833 10.417 15.502 10.631 15.315C8.966 15.126 7.215 14.482 7.215 11.61C7.215 10.791 7.508 10.122 7.988 9.597C7.911 9.407 7.653 8.644 8.062 7.611C8.062 7.611 8.693 7.409 10.128 8.381C10.727 8.214 11.37 8.131 12.008 8.128C12.646 8.131 13.289 8.214 13.889 8.381C15.323 7.409 15.953 7.611 15.953 7.611C16.363 8.644 16.105 9.407 16.028 9.597C16.509 10.122 16.8 10.791 16.8 11.61C16.8 14.489 15.046 15.123 13.376 15.309C13.645 15.541 13.885 15.998 13.885 16.698C13.885 17.701 13.876 18.51 13.876 18.758C13.876 18.959 14.011 19.192 14.392 19.119C17.369 18.125 19.5 15.313 19.5 12C19.5 7.857 16.143 4.5 12 4.5Z"
      fill="white"
    />
  </svg>
);

export const WebPortalIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#1453D1" />
    <circle cx="12" cy="12" r="6.5" stroke="white" strokeWidth="1.6" />
    <ellipse cx="12" cy="12" rx="3" ry="6.5" stroke="white" strokeWidth="1.5" />
    <path d="M5.8 12H18.2" stroke="white" strokeWidth="1.5" />
  </svg>
);

export interface BrandLogoEntry {
  src?: string;
  alt: string;
  label: string;
  bg?: string;
  fit?: 'cover' | 'contain';
}

export const BRAND_LOGO_SOURCES: Record<string, BrandLogoEntry> = {
  // Global & Tier-1 Exchanges (Local Verified Official Logos)
  binance: {
    src: '/assets/exchanges/binance_cmc.png',
    alt: 'Binance Official Logo',
    label: 'BNB',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  okx: {
    src: '/assets/exchanges/okx_cmc.png',
    alt: 'OKX Official Logo',
    label: 'OKX',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bybit: {
    src: '/assets/exchanges/bybit_cmc.png',
    alt: 'Bybit Official Logo',
    label: 'BYB',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bitget: {
    src: '/assets/exchanges/bitget_cmc.png',
    alt: 'Bitget Official Logo',
    label: 'BGB',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  lbank: {
    src: '/assets/exchanges/lbank_cmc.png',
    alt: 'LBank Official Logo',
    label: 'LBK',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bingx: {
    src: '/assets/exchanges/bingx_official.png',
    alt: 'BingX Official Logo',
    label: 'BGX',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  mexc: {
    src: '/assets/exchanges/mexc_official.png',
    alt: 'MEXC (ex-MXC) Official Logo',
    label: 'MXC',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bydfi: {
    src: '/assets/exchanges/bydfi_official.png',
    alt: 'BYDFi (ex-Bityard) Official Logo',
    label: 'BDF',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bitrue: {
    src: '/assets/exchanges/bitrue_cmc.png',
    alt: 'Bitrue Exchange Official Logo',
    label: 'BTR',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bkex: {
    src: '/assets/exchanges/bkex_official_v3.png',
    alt: 'BKEX Exchange Official Logo',
    label: 'BKX',
    bg: '#FFFFFF',
    fit: 'cover',
  },
  moonxbt: {
    src: '/assets/exchanges/moonxbt_official.png',
    alt: 'MoonXBT Official Logo',
    label: 'MXB',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  boboo: {
    src: '/assets/exchanges/boboo_official_v3.png',
    alt: 'Boboo Exchange Official Logo',
    label: 'BOB',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  crex24: {
    src: '/assets/exchanges/crex24_official_v3.png',
    alt: 'Crex24 Official Logo',
    label: 'C24',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  aevo: {
    src: '/assets/exchanges/aevo_cmc.png',
    alt: 'Aevo Exchange Official Logo',
    label: 'AEVO',
    bg: '#FFFFFF',
    fit: 'contain',
  },

  // Indonesian Licensed Exchanges & Crypto Platforms (Local Verified Official Logos)
  pintu: {
    src: '/assets/exchanges/pintu_v3.jpg',
    alt: 'PINTU Official Logo',
    label: 'PNT',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  tokocrypto: {
    src: '/assets/exchanges/tokocrypto_cmc.png',
    alt: 'Tokocrypto Official Logo',
    label: 'TKO',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  reku: {
    src: '/assets/exchanges/reku_v3.jpg',
    alt: 'Reku Official Logo',
    label: 'RKU',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  tokenomy: {
    src: '/assets/exchanges/tokenomy_v3.jpg',
    alt: 'Tokenomy Official Logo',
    label: 'TEN',
    bg: '#FFFFFF',
    fit: 'cover',
  },
  zipmex: {
    src: '/assets/exchanges/zipmex_v3.png',
    alt: 'Zipmex Official Logo',
    label: 'ZMT',
    bg: '#FFFFFF',
    fit: 'cover',
  },
  bittime: {
    src: '/assets/exchanges/bittime_fav.png',
    alt: 'Bittime Official Logo',
    label: 'BTM',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  nobi: {
    src: '/assets/exchanges/nobi_mark.svg',
    alt: 'NOBI Official Logo',
    label: 'NOBI',
    bg: '#FFFFFF',
    fit: 'contain',
  },

  // Corporate, Web3 Community, Media & Token Ecosystem Partners (Local Verified Official Logos)
  telkom: {
    src: '/assets/exchanges/telkom_official.png',
    alt: 'PT. Telkom Indonesia Official Logo',
    label: 'TLK',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  visionet: {
    src: '/assets/exchanges/visionet.png',
    alt: 'PT. Visionet Data International Official Logo',
    label: 'VDI',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  bei: {
    src: '/assets/exchanges/idx.png',
    alt: 'Bursa Efek Indonesia (IDX) Official Logo',
    label: 'IDX',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  cfund: {
    src: '/assets/exchanges/cfund_official.png',
    alt: 'PT. CFUND Official Logo',
    label: 'CF',
    bg: '#FFFFFF',
    fit: 'cover',
  },
  bullets: {
    src: '/assets/exchanges/bullets_official.png',
    alt: 'Bullets Finance Official Logo',
    label: 'BLT',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  chverse: {
    src: '/assets/exchanges/chverse_official.jpg',
    alt: 'CHVerse Official Logo',
    label: 'CHV',
    bg: '#FFFFFF',
    fit: 'cover',
  },
  mediakrypto: {
    src: '/assets/exchanges/mediakrypto_official.jpg',
    alt: 'Media Kripto Official Logo',
    label: 'MK',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  vcgamers: {
    src: '/assets/exchanges/vcgamers_cmc.png',
    alt: 'VCGamers ($VCG) Official Logo',
    label: 'VCG',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  sandbox: {
    src: '/assets/exchanges/sandbox_cmc.png',
    alt: 'The Sandbox ($SAND) Official Logo',
    label: 'SAND',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  cardano: {
    src: '/assets/exchanges/cardano_cmc.png',
    alt: 'Cardano Official Logo',
    label: 'ADA',
    bg: '#FFFFFF',
    fit: 'contain',
  },
  brcdex: {
    src: '/assets/exchanges/brcdex_cmc.png',
    alt: 'BRCDEX (BRC-20 DEX) Official Logo',
    label: 'BRC',
    bg: '#FFFFFF',
    fit: 'cover',
  },
  web3: {
    src: '/assets/exchanges/web3_official.png',
    alt: 'Web3 Foundation Official Logo',
    label: 'W3',
    bg: '#FFFFFF',
    fit: 'cover',
  },
};

export function ExchangeOfficialLogo({ id, className = 'w-11 h-11' }: { id: string; className?: string }) {
  const [failed, setFailed] = React.useState(false);
  const entry = BRAND_LOGO_SOURCES[id];

  if (!entry || !entry.src || failed) {
    return (
      <div
        className={`${className} rounded-[14px] flex items-center justify-center font-display font-bold text-xs shrink-0 ${
          entry?.bg ? 'text-white' : 'bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]'
        }`}
        style={entry?.bg && entry.bg !== '#FFFFFF' ? { backgroundColor: entry.bg } : undefined}
        aria-label={entry?.alt ?? id}
      >
        {entry?.label ?? id.slice(0, 3).toUpperCase()}
      </div>
    );
  }

  const isCover = entry.fit === 'cover';

  return (
    <div
      className={`${className} rounded-[14px] overflow-hidden bg-white flex items-center justify-center shrink-0 ${
        isCover ? '' : 'p-1.5'
      }`}
    >
      <img
        src={entry.src}
        alt={entry.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full ${isCover ? 'object-cover' : 'object-contain'}`}
      />
    </div>
  );
}

export const CorporateOfficialLogo: React.FC<{ logoKey: string } & IconProps> = ({
  logoKey,
  className = 'w-11 h-11',
}) => <ExchangeOfficialLogo id={logoKey} className={className} />;

export function SocialBrandIcon({ id, className = 'w-7 h-7' }: { id: string; className?: string }) {
  switch (id) {
    case 'youtube':
      return <YouTubeIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    case 'twitter':
      return <XTwitterIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'linkedin':
      return <LinkedInIcon className={className} />;
    case 'telegram':
    case 'telegram-personal':
      return <TelegramIcon className={className} />;
    case 'github':
      return <GitHubIcon className={className} />;
    case 'medium':
      return <MediumIcon className={className} />;
    case 'personal-link3':
    case 'chverse-link3':
    case 'chverse-x':
      return id === 'chverse-x' ? <XTwitterIcon className={className} /> : <Link3Icon className={className} />;
    default:
      return <WebPortalIcon className={className} />;
  }
}
