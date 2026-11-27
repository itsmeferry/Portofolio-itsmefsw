import React, { useState } from 'react';

interface LogoProps {
  className?: string;
}

const EXCHANGE_LOGO_FILES: Record<string, { src: string; alt: string; label: string }> = {
  binance: { src: '/assets/exchanges/binance.jpg', alt: 'Binance Official Logo', label: 'BNB' },
  okx: { src: '/assets/exchanges/okx.jpg', alt: 'OKX Official Logo', label: 'OKX' },
  bybit: { src: '/assets/exchanges/bybit_logo.png', alt: 'Bybit Official Logo', label: 'BYB' },
  bitget: { src: '/assets/exchanges/bitget.png', alt: 'Bitget Official Logo', label: 'BGB' },
  lbank: { src: '/assets/exchanges/lbank_cmc.png', alt: 'LBank Official Logo', label: 'LBK' },
  pintu: { src: '/assets/exchanges/pintu.jpg', alt: 'PINTU Official Logo', label: 'PNT' },
  tokocrypto: { src: '/assets/exchanges/tokocrypto_cmc.png', alt: 'Tokocrypto Official Logo', label: 'TKO' },
  bittime: { src: '/assets/exchanges/bittime_fav.png', alt: 'Bittime Official Logo', label: 'BTM' },
  reku: { src: '/assets/exchanges/reku.jpg', alt: 'Reku Official Logo', label: 'RKU' },
  tokenomy: { src: '/assets/exchanges/tokenomy.jpg', alt: 'Tokenomy Official Logo', label: 'TEN' },
  zipmex: { src: '/assets/exchanges/zipmex_cmc.png', alt: 'Zipmex Official Logo', label: 'ZMT' },
  boboo: { src: '/assets/exchanges/boboo_cmc.png', alt: 'Boboo Official Logo', label: 'BOB' },
  crex24: { src: '/assets/exchanges/crex24_cmc.png', alt: 'Crex24 Official Logo', label: 'C24' },
};

const CORPORATE_LOGO_FILES: Record<string, { src?: string; alt: string; bg: string; label: string }> = {
  visionet: {
    src: '/assets/exchanges/visionet.png',
    alt: 'PT. Visionet Data International Official Logo',
    bg: '#FFFFFF',
    label: 'VDI',
  },
  bei: {
    src: '/assets/exchanges/idx.png',
    alt: 'Bursa Efek Indonesia (IDX) Official Logo',
    bg: '#FFFFFF',
    label: 'IDX',
  },
  bybit: {
    src: '/assets/exchanges/bybit_logo.png',
    alt: 'Bybit Exchange Official Logo',
    bg: '#FFFFFF',
    label: 'BYB',
  },
  bitget: {
    src: '/assets/exchanges/bitget.png',
    alt: 'Bitget Exchange Official Logo',
    bg: '#FFFFFF',
    label: 'BGB',
  },
  chverse: {
    alt: 'CHVerse Official Mark',
    bg: '#1453D1',
    label: 'CHV',
  },
  bullets: {
    alt: 'Bullets Finance Mark',
    bg: '#0B6E4F',
    label: 'BLT',
  },
  cfund: {
    alt: 'PT. CFUND Mark',
    bg: '#1E293B',
    label: 'CF',
  },
  mediakrypto: {
    alt: 'Media Kripto Official Mark',
    bg: '#334155',
    label: 'MK',
  },
  telkom: {
    alt: 'PT. Telkom Indonesia Mark',
    bg: '#D9232E',
    label: 'TLK',
  },
};

export function ExchangeOfficialLogo({ id, className = 'w-11 h-11' }: { id: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const entry = EXCHANGE_LOGO_FILES[id];

  if (!entry || failed) {
    return (
      <div
        className={`${className} rounded-[14px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] flex items-center justify-center font-display font-bold text-xs shrink-0`}
        aria-label={entry?.alt ?? id}
      >
        {entry?.label ?? id.slice(0, 3).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={`${className} rounded-[14px] overflow-hidden bg-white border border-black/8 flex items-center justify-center shrink-0`}
    >
      <img
        src={entry.src}
        alt={entry.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export const CorporateOfficialLogo: React.FC<{ logoKey: string } & LogoProps> = ({
  logoKey,
  className = 'w-11 h-11',
}) => {
  const [failed, setFailed] = useState(false);
  const entry = CORPORATE_LOGO_FILES[logoKey];

  if (entry?.src && !failed) {
    return (
      <div
        className={`${className} rounded-[14px] overflow-hidden bg-white border border-black/8 flex items-center justify-center p-1 shrink-0`}
      >
        <img
          src={entry.src}
          alt={entry.alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} rounded-[14px] flex items-center justify-center font-display font-bold text-xs text-white shrink-0`}
      style={{ backgroundColor: entry?.bg ?? '#1453D1' }}
      aria-label={entry?.alt ?? logoKey}
    >
      {entry?.label ?? logoKey.slice(0, 3).toUpperCase()}
    </div>
  );
};
