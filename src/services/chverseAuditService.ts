import { EXCHANGE_EVENTS, EXCHANGE_PARTNERS, TOKEN_PROJECTS } from '../data/portfolioData';

export type CHVersePostKind = 'ama' | 'partnership' | 'event' | 'other';

export interface CHVersePostMetadata {
  postId: number;
  url: string;
  date: string;
  text: string;
  excerpt: string;
  forwardedFrom?: string;
  mentionsTargetBrand: boolean;
  kind: CHVersePostKind;
  detectedProjects: string[];
}

export interface CHVerseAuditDiffResult {
  channelUrl: string;
  totalFetchedPosts: number;
  missingAmas: CHVersePostMetadata[];
  missingPartnerships: CHVersePostMetadata[];
  missingEvents: CHVersePostMetadata[];
  missingProjectNames: string[];
  missingPartnerExchanges: string[];
}

const KNOWN_BRAND_KEYWORDS = ['chverse', 'cryptohunters', 'crypto hunters', 'ferry', 'itsmefsw', 'trabar', 'trabas'];

const ENTITY_MENTION_PATTERNS: { name: string; pattern: RegExp }[] = [
  { name: 'LBank Exchange', pattern: /\blbank\b/i },
  { name: 'Binance', pattern: /\bbinance\b/i },
  { name: 'Bybit', pattern: /\bbybit\b/i },
  { name: 'Bitget', pattern: /\bbitget\b/i },
  { name: 'OKX', pattern: /\bokx\b|\bokex\b/i },
  { name: 'BingX', pattern: /\bbingx\b/i },
  { name: 'MEXC', pattern: /\bmexc\b|\bmxc\b/i },
  { name: 'BYDFi', pattern: /\bbydfi\b|\bbityard\b/i },
  { name: 'PINTU', pattern: /\bpintu\b/i },
  { name: 'Tokocrypto', pattern: /\btokocrypto\b|\btko\b/i },
  { name: 'Reku', pattern: /\breku\b|\brekeningku\b/i },
  { name: 'Tokenomy', pattern: /\btokenomy\b/i },
  { name: 'Bittime', pattern: /\bbittime\b/i },
  { name: 'BRCDEX', pattern: /\bbrcdex\b/i },
  { name: 'SendingMe / Sending Labs', pattern: /\bsendingme\b|\bsending labs\b/i },
  { name: 'Aevo', pattern: /\baevo\b/i },
  { name: 'SUI Foundation', pattern: /\bsui\b/i },
  { name: 'Cardano Spot', pattern: /\bcardano spot\b/i },
  { name: 'Sandbox', pattern: /\bsandbox\b|\bsand\b/i },
  { name: 'VCGamers', pattern: /\bvcgamers\b/i },
  { name: 'Bulletswap Finance', pattern: /\bbulletswap\b/i },
  { name: 'Blast Launch', pattern: /\bblast launch\b/i },
];

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#0?36;/g, '$')
    .replace(/&#0?33;/g, '!')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyCHVersePost(text: string): CHVersePostKind {
  const low = text.toLowerCase();
  if (
    /\bama\b|ask me anything|voice ama|twitter space|x space|pengumuman ama/i.test(low) &&
    !low.includes('referral code:')
  ) {
    return 'ama';
  }
  if (
    /partnership|strategic partner|community partner|media partner|official partner|collab|collaboration|berpartner/i.test(
      low
    )
  ) {
    return 'partnership';
  }
  if (/trabar|trabas|ngobras|giveaway|whitelist|kompetisi|competition|roadshow|campaign/i.test(low)) {
    return 'event';
  }
  return 'other';
}

function extractDetectedEntities(text: string): string[] {
  const hits: string[] = [];
  for (const { name, pattern } of ENTITY_MENTION_PATTERNS) {
    if (pattern.test(text)) {
      hits.push(name);
    }
  }
  return hits;
}

/**
 * Parses raw HTML from the public Telegram preview endpoint (`https://t.me/s/CHVerse`).
 */
export function parseCHVerseChannelHtml(html: string): CHVersePostMetadata[] {
  const blocks = html.split('tgme_widget_message_wrap').slice(1);
  const parsed: CHVersePostMetadata[] = [];

  for (const block of blocks) {
    const idMatch = block.match(/data-post="CHVerse\/(\d+)"/);
    if (!idMatch) continue;

    const postId = Number(idMatch[1]);
    const dateMatch = block.match(/datetime="([^"]+)"/);
    const textMatch = block.match(/<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    const fwdMatch = block.match(/tgme_widget_message_forwarded_from_name[^>]*>([\s\S]*?)</);

    const text = textMatch ? stripHtmlTags(textMatch[1]) : '';
    const forwardedFrom = fwdMatch ? stripHtmlTags(fwdMatch[1]) : undefined;
    const low = text.toLowerCase();
    const mentionsTargetBrand = KNOWN_BRAND_KEYWORDS.some((kw) => low.includes(kw));

    parsed.push({
      postId,
      url: `https://t.me/CHVerse/${postId}`,
      date: dateMatch ? dateMatch[1].slice(0, 10) : '',
      text,
      excerpt: text.slice(0, 180),
      forwardedFrom,
      mentionsTargetBrand,
      kind: classifyCHVersePost(text),
      detectedProjects: extractDetectedEntities(text),
    });
  }

  return parsed.sort((a, b) => b.postId - a.postId);
}

/**
 * Fetches live HTML metadata from https://t.me/s/CHVerse (optional query or cursor pagination)
 * and compares it against existing `EXCHANGE_PARTNERS`, `EXCHANGE_EVENTS`, and `TOKEN_PROJECTS`.
 */
export async function fetchCHVerseChannelMetadata(options?: {
  query?: string;
  beforePostId?: number;
  proxyEndpoint?: string;
}): Promise<CHVersePostMetadata[]> {
  const targetUrl = new URL('https://t.me/s/CHVerse');
  if (options?.query) {
    targetUrl.searchParams.set('q', options.query);
  }
  if (options?.beforePostId) {
    targetUrl.searchParams.set('before', String(options.beforePostId));
  }

  const fetchUrl = options?.proxyEndpoint
    ? `${options.proxyEndpoint}?url=${encodeURIComponent(targetUrl.toString())}`
    : targetUrl.toString();

  const response = await fetch(fetchUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch CHVerse channel metadata (${response.status})`);
  }

  const html = await response.text();
  return parseCHVerseChannelHtml(html);
}

/**
 * Compares fetched `t.me/CHVerse` post metadata against `portfolioData.ts` exports.
 */
export function compareCHVerseWithPortfolio(posts: CHVersePostMetadata[]): CHVerseAuditDiffResult {
  const existingUrls = new Set(EXCHANGE_EVENTS.map((e) => e.url.toLowerCase()));
  const existingExchangeNames = new Set(
    EXCHANGE_PARTNERS.flatMap((ex) => [ex.name.toLowerCase(), ex.listedAs.toLowerCase(), ex.id.toLowerCase()])
  );
  const existingProjectBlob = TOKEN_PROJECTS.map(
    (p) => `${p.name} ${p.ticker} ${p.descriptionId} ${p.descriptionEn}`
  )
    .join(' ')
    .toLowerCase();

  const missingAmas: CHVersePostMetadata[] = [];
  const missingPartnerships: CHVersePostMetadata[] = [];
  const missingEvents: CHVersePostMetadata[] = [];
  const missingProjectsSet = new Set<string>();
  const missingExchangesSet = new Set<string>();

  for (const post of posts) {
    if (existingUrls.has(post.url.toLowerCase())) continue;
    if (post.forwardedFrom && !post.mentionsTargetBrand) continue;
    if (!post.mentionsTargetBrand && post.kind === 'other') continue;

    if (post.kind === 'ama') {
      missingAmas.push(post);
    } else if (post.kind === 'partnership') {
      missingPartnerships.push(post);
    } else if (post.kind === 'event') {
      missingEvents.push(post);
    }

    for (const entity of post.detectedProjects) {
      const entityKey = entity.toLowerCase().split(' ')[0];
      const inPartners = Array.from(existingExchangeNames).some((name) => name.includes(entityKey));
      if (!inPartners && !existingProjectBlob.includes(entityKey)) {
        missingProjectsSet.add(entity);
      }
      if (!inPartners && /exchange|dex|reku|pintu|tokocrypto|lbank|binance|bybit|bitget|okx/i.test(entity)) {
        missingExchangesSet.add(entity);
      }
    }
  }

  return {
    channelUrl: 'https://t.me/CHVerse',
    totalFetchedPosts: posts.length,
    missingAmas,
    missingPartnerships,
    missingEvents,
    missingProjectNames: Array.from(missingProjectsSet),
    missingPartnerExchanges: Array.from(missingExchangesSet),
  };
}

export async function auditCHVerseChannelAgainstPortfolio(options?: {
  query?: string;
  beforePostId?: number;
  proxyEndpoint?: string;
}): Promise<CHVerseAuditDiffResult> {
  const posts = await fetchCHVerseChannelMetadata(options);
  return compareCHVerseWithPortfolio(posts);
}
