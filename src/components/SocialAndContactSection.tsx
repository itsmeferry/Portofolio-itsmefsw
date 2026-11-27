import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { Lang, PROFILE_DATA, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialBrandIcon } from './BrandIcons';
import { MaterialDivider } from './MaterialDivider';

interface SocialAndContactSectionProps {
  lang: Lang;
  selectedTopic?: string;
}

const TOPIC_TEMPLATES: Record<string, { id: string; en: string }> = {
  'Trading & Exchange Partnership': {
    id: 'Halo Ferry Surya Windy, saya tertarik membahas kerja sama kemitraan exchange, kolaborasi komunitas CHVerse, atau sesi trading bersama.',
    en: 'Hi Ferry Surya Windy, I would like to discuss an exchange partnership, CHVerse community collaboration, or trading session.',
  },
  'Content Creator & YouTube Review': {
    id: 'Halo Ferry (@itsmefsw), kami ingin mengajak kolaborasi pembuatan konten YouTube / TikTok review untuk produk & ekosistem kami.',
    en: 'Hi Ferry (@itsmefsw), we would love to collaborate on a dedicated YouTube / TikTok review for our platform and ecosystem.',
  },
  'AMA Hosting & Community Building': {
    id: 'Halo Ferry, kami ingin mengundang Anda & tim CHVerse untuk menjadi host Voice/Text AMA serta membantu pertumbuhan komunitas di Indonesia.',
    en: 'Hi Ferry, we would like to invite you and CHVerse to host an official Voice/Text AMA and expand our Indonesian community.',
  },
  'Android / Apple App & Web3 Development': {
    id: 'Halo Ferry, saya melihat karya Anda termasuk WargaKITA-17 di GitHub dan ingin berdiskusi tentang pembuatan aplikasi Android / Apple (iOS) atau Web3.',
    en: 'Hi Ferry, I saw your work including WargaKITA-17 on GitHub and would like to discuss building an Android / Apple (iOS) or Web3 application.',
  },
  'IT & Network Consultation': {
    id: 'Halo Ferry, saya ingin berkonsultasi mengenai kebutuhan infrastruktur IT, jaringan, atau manajemen proyek teknis.',
    en: 'Hi Ferry, I would like to consult regarding IT infrastructure, networking, or technical project execution.',
  },
};

export const SocialAndContactSection: React.FC<SocialAndContactSectionProps> = ({
  lang,
  selectedTopic,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderTopic, setSenderTopic] = useState(selectedTopic || 'Trading & Exchange Partnership');
  const [senderMessage, setSenderMessage] = useState('');
  const [formSent, setFormSent] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTopic) {
      setSenderTopic(selectedTopic);
    }
  }, [selectedTopic]);

  const getRelatableBody = (customMessage?: string, name?: string) => {
    const template =
      TOPIC_TEMPLATES[senderTopic]?.[lang] ??
      TOPIC_TEMPLATES['Trading & Exchange Partnership'][lang];
    const base = customMessage?.trim() ? customMessage.trim() : template;
    const signature = name?.trim()
      ? lang === 'id'
        ? `\n\nSalam hangat,\n${name.trim()}`
        : `\n\nBest regards,\n${name.trim()}`
      : '';
    return `${base}${signature}`;
  };

  const buildMailtoHref = (customMessage?: string, name?: string) => {
    const subject = encodeURIComponent(
      `[Portfolio Ferry Surya] ${senderTopic}${name?.trim() ? ` — ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(getRelatableBody(customMessage, name));
    return `mailto:${PROFILE_DATA.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (customMessage?: string, name?: string) => {
    const text = encodeURIComponent(
      `[${senderTopic}]\n${getRelatableBody(customMessage, name)}`
    );
    return `https://wa.me/${PROFILE_DATA.whatsappNumber}?text=${text}`;
  };

  const buildTelegramHref = () => {
    const text = encodeURIComponent(getRelatableBody(senderMessage, senderName));
    return `${PROFILE_DATA.telegramPersonalUrl}?text=${text}`;
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoHref(senderMessage, senderName);
    setFormSent(
      lang === 'id'
        ? `Membuka aplikasi email ke ${PROFILE_DATA.email} dengan pesan siap kirim...`
        : `Opening email client to ${PROFILE_DATA.email} with your pre-filled message...`
    );
    setTimeout(() => setFormSent(null), 3500);
  };

  const handleWhatsAppDirect = () => {
    window.open(buildWhatsAppHref(senderMessage, senderName), '_blank', 'noopener,noreferrer');
    setFormSent(
      lang === 'id'
        ? 'Membuka WhatsApp dengan pesan otomatis siap kirim...'
        : 'Opening WhatsApp with your pre-filled message...'
    );
    setTimeout(() => setFormSent(null), 3500);
  };

  return (
    <>
      {/* Social Media & Digital Properties Hub */}
      <section id="sosial" className="py-14 sm:py-18">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--md-primary)] mb-2">
            {lang === 'id' ? 'Jejaring Sosial & Kanal Resmi' : 'Official Social & Media Channels'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            {lang === 'id'
              ? 'Terhubung langsung melalui media sosial, Telegram, GitHub & portal kripto'
              : 'Connect across official social media, Telegram, GitHub & crypto hubs'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SOCIAL_LINKS.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-[24px] bg-[var(--md-surface-low)] p-5 flex items-center justify-between gap-4 hover:bg-[var(--md-surface-container)] md-transition"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 min-w-0 flex-1 group"
                >
                  <div className="w-12 h-12 rounded-[16px] bg-[var(--md-surface)] flex items-center justify-center shrink-0">
                    <SocialBrandIcon id={item.id} className="w-7 h-7" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--md-on-surface-variant)] truncate">
                      {item.platform} · {lang === 'id' ? item.roleId : item.roleEn}
                    </p>
                    <p className="text-base font-bold tracking-tight truncate group-hover:text-[var(--md-primary)] md-transition">
                      {item.displayLabel}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.handle)}
                    aria-label={lang === 'id' ? `Salin ${item.handle}` : `Copy ${item.handle}`}
                    title={lang === 'id' ? 'Salin handle' : 'Copy handle'}
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-[var(--md-surface)] hover:bg-[var(--md-primary-container)] text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-primary-container)] cursor-pointer md-transition"
                  >
                    {isCopied ? <Check className="w-4 h-4 text-[var(--md-primary)]" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka ${item.platform}`}
                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-[var(--md-surface)] hover:bg-[var(--md-primary)] text-[var(--md-on-surface)] hover:text-[var(--md-on-primary)] md-transition"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* OpenGraph Share Card & Bio Distribution Bar */}
        <div className="mt-8 rounded-[28px] bg-[var(--md-surface-low)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 rounded-[20px] overflow-hidden bg-[var(--md-surface-container)] aspect-video">
            <img
              src="/og-share.jpg"
              alt="OpenGraph Share Card Ferry Surya Windy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[var(--md-primary)] flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Kartu Preview Link & Siap Distribusi' : 'Share Card Ready for Bio & Outreach'}</span>
            </p>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              {lang === 'id'
                ? 'Tampilan OpenGraph saat dibagikan ke X, Telegram & LinkedIn'
                : 'Rich OpenGraph card preview across X, Telegram & LinkedIn'}
            </h3>
            <p className="text-sm text-[var(--md-on-surface-variant)] leading-relaxed">
              {lang === 'id'
                ? 'Portofolio ini telah dioptimasi dengan kartu preview OpenGraph, Twitter Summary Large Image, dan Schema.org agar tampil profesional ketika dipasang di bio @itsmefsw maupun link3.to/itsmeferry.'
                : 'Configured with OpenGraph, Twitter Summary Large Image, and Schema.org metadata so shared links render a branded preview across social bios and partner DMs.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'share-url',
                    typeof window !== 'undefined' ? window.location.origin : 'https://link3.to/itsmeferry'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 md-transition"
              >
                {copiedId === 'share-url' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copiedId === 'share-url'
                    ? lang === 'id'
                      ? 'Link Portofolio Tersalin'
                      : 'Portfolio Link Copied'
                    : lang === 'id'
                      ? 'Salin Link Portofolio'
                      : 'Copy Portfolio URL'}
                </span>
              </button>
              <a
                href={PROFILE_DATA.personalLink3Url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs font-semibold whitespace-nowrap shrink-0 md-transition"
              >
                <span>link3.to/itsmeferry</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <MaterialDivider variant="trio" />

      {/* Contact & Collaboration Section */}
      <section id="kontak" className="py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-[28px] bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold opacity-80">
                {lang === 'id' ? 'Kolaborasi & Kontak Langsung' : 'Direct Contact & Collaboration'}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-balance">
                {lang === 'id'
                  ? 'Diskusikan kemitraan exchange, AMA, konten, atau build aplikasi'
                  : 'Discuss exchange partnerships, AMA hosting, content, or app builds'}
              </h2>
              <p className="text-sm leading-relaxed opacity-90">
                {lang === 'id'
                  ? 'Klik langsung Email, WhatsApp, atau Telegram di bawah — teks pesan otomatis langsung terisi sehingga Anda tinggal kirim.'
                  : 'Tap Email, WhatsApp, or Telegram below — an engaging pre-filled message is ready for you to send right away.'}
              </p>
            </div>

            <div className="space-y-3.5 pt-6 border-t border-current/15">
              {/* Direct Email Link with Pre-Filled Subject & Body */}
              <div className="flex items-center justify-between gap-3">
                <a
                  href={buildMailtoHref()}
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-semibold truncate group-hover:underline">
                    {PROFILE_DATA.email}
                  </span>
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE_DATA.email)}
                    aria-label={lang === 'id' ? 'Salin email' : 'Copy email'}
                    title={lang === 'id' ? 'Salin email' : 'Copy email'}
                    className="w-9 h-9 rounded-xl bg-[var(--md-surface)]/75 text-[var(--md-on-surface)] flex items-center justify-center cursor-pointer hover:bg-[var(--md-surface)] md-transition"
                  >
                    {copiedId === 'email' ? <Check className="w-3.5 h-3.5 text-[var(--md-primary)]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
                  >
                    <span>{lang === 'id' ? 'Kirim Email' : 'Email'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Direct WhatsApp Link with Pre-Filled Text */}
              <div className="flex items-center justify-between gap-3">
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-semibold font-mono-num truncate group-hover:underline">
                    {PROFILE_DATA.phonePrimary}
                  </span>
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE_DATA.phonePrimary)}
                    aria-label={lang === 'id' ? 'Salin nomor WhatsApp' : 'Copy WhatsApp number'}
                    title={lang === 'id' ? 'Salin nomor' : 'Copy number'}
                    className="w-9 h-9 rounded-xl bg-[var(--md-surface)]/75 text-[var(--md-on-surface)] flex items-center justify-center cursor-pointer hover:bg-[var(--md-surface)] md-transition"
                  >
                    {copiedId === 'phone' ? <Check className="w-3.5 h-3.5 text-[var(--md-primary)]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold whitespace-nowrap shrink-0 hover:opacity-95 md-transition"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Direct Telegram DM Link */}
              <div className="flex items-center justify-between gap-3">
                <a
                  href={buildTelegramHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-w-0 flex-1 group"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-semibold truncate group-hover:underline">
                    t.me/FerrySurya
                  </span>
                </a>
                <a
                  href={buildTelegramHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--md-surface)]/80 hover:bg-[var(--md-surface)] text-[var(--md-on-surface)] text-xs font-semibold whitespace-nowrap shrink-0 md-transition"
                >
                  <span>Telegram DM</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="text-sm opacity-90">{PROFILE_DATA.address}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleEmailSubmit}
            className="lg:col-span-7 rounded-[28px] bg-[var(--md-surface-low)] p-7 sm:p-9 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold tracking-tight">
                {lang === 'id' ? 'Kirim Pesan Cepat via WhatsApp atau Email' : 'Send a Quick WhatsApp or Email Inquiry'}
              </h3>
              <button
                type="button"
                onClick={() => setSenderMessage(TOPIC_TEMPLATES[senderTopic]?.[lang] ?? '')}
                className="text-xs font-semibold text-[var(--md-primary)] hover:underline cursor-pointer"
              >
                {lang === 'id' ? 'Isi Teks Otomatis' : 'Auto-Fill Template'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-semibold text-[var(--md-on-surface-variant)]">
                  {lang === 'id' ? 'Nama / Perusahaan' : 'Name / Organization'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={lang === 'id' ? 'Contoh: Tim Marketing Exchange' : 'e.g. Exchange Partnership Team'}
                  className="w-full px-4 py-3 rounded-2xl bg-[var(--md-surface)] text-sm text-[var(--md-on-surface)] border border-[var(--md-outline)] focus:outline-none focus:border-[var(--md-primary)]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-topic" className="text-xs font-semibold text-[var(--md-on-surface-variant)]">
                  {lang === 'id' ? 'Topik Kolaborasi' : 'Collaboration Topic'}
                </label>
                <select
                  id="contact-topic"
                  value={senderTopic}
                  onChange={(e) => setSenderTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[var(--md-surface)] text-sm text-[var(--md-on-surface)] border border-[var(--md-outline)] focus:outline-none focus:border-[var(--md-primary)]"
                >
                  <option value="Trading & Exchange Partnership">
                    {lang === 'id' ? 'Kemitraan Exchange & Trading' : 'Exchange & Trading Partnership'}
                  </option>
                  <option value="Content Creator & YouTube Review">
                    {lang === 'id' ? 'Content Creator & Review YouTube' : 'Content Creator & YouTube Review'}
                  </option>
                  <option value="AMA Hosting & Community Building">
                    {lang === 'id' ? 'AMA Hosting & Komunitas' : 'AMA Hosting & Community Building'}
                  </option>
                  <option value="Android / Apple App & Web3 Development">
                    {lang === 'id' ? 'Pembuatan Aplikasi Android, Apple (iOS) & Web3' : 'Android, Apple (iOS) & Web3 App Build'}
                  </option>
                  <option value="IT & Network Consultation">
                    {lang === 'id' ? 'Konsultasi IT & Jaringan' : 'IT & Network Consultation'}
                  </option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-semibold text-[var(--md-on-surface-variant)]">
                {lang === 'id' ? 'Detail Pesan (otomatis terisi jika dikosongkan)' : 'Message Details (auto-filled if left blank)'}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={senderMessage}
                onChange={(e) => setSenderMessage(e.target.value)}
                placeholder={TOPIC_TEMPLATES[senderTopic]?.[lang] ?? ''}
                className="w-full px-4 py-3 rounded-2xl bg-[var(--md-surface)] text-sm text-[var(--md-on-surface)] border border-[var(--md-outline)] focus:outline-none focus:border-[var(--md-primary)] resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {formSent ? (
                <p className="text-sm font-medium text-[var(--md-primary)]">{formSent}</p>
              ) : (
                <p className="text-xs text-[var(--md-on-surface-variant)]">
                  {lang === 'id'
                    ? `Email: ${PROFILE_DATA.email} · WA: ${PROFILE_DATA.phonePrimary}`
                    : `Email: ${PROFILE_DATA.email} · WA: ${PROFILE_DATA.phonePrimary}`}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-[var(--md-on-surface)] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer md-transition"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--md-primary)]" />
                  <span>{lang === 'id' ? 'Chat WhatsApp' : 'Send via WhatsApp'}</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--md-primary)] text-[var(--md-on-primary)] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 md-transition"
                >
                  <Mail className="w-4 h-4" />
                  <span>{lang === 'id' ? 'Kirim Email' : 'Send Email'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};
