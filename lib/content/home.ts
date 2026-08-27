/** Homepage CMS content — Wangchuks Difference + section headings */

export type HomeDifferentiator = {
  icon: string
  title: string
  description: string
}

export type HomeQuickAnswer = {
  q: string
  a: string
}

export type HomeContent = {
  quickAnswers: {
    title: string
    subtitle: string
    items: HomeQuickAnswer[]
  }
  differentiators: {
    eyebrow: string
    title: string
    titleAccent: string
    items: HomeDifferentiator[]
  }
  featured: {
    eyebrow: string
    title: string
    titleColor: string
    subtitle: string
  }
}

export const HOME_DEFAULTS: HomeContent = {
  quickAnswers: {
    title: 'Quick answers',
    subtitle: 'The essentials before you plan your Bhutan journey.',
    items: [
      {
        q: 'Visa?',
        a: 'Required for most visitors. We handle the visa with your booking.',
      },
      {
        q: 'Best season?',
        a: 'Mar–May and Sep–Nov for clear skies; festivals and treks run year-round.',
      },
      {
        q: 'Trip cost?',
        a: 'Depends on season, group size, and route. Share a brief — we quote clearly.',
      },
      {
        q: 'Safe to visit?',
        a: 'Yes. Bhutan is among the safest destinations in the region for travelers.',
      },
    ],
  },
  differentiators: {
    eyebrow: 'Why Choose Us',
    title: 'The Wangchuks',
    titleAccent: 'Difference',
    items: [
      {
        icon: 'Heart',
        title: 'Local Expertise',
        description:
          'Bhutanese-owned since 2008. We know every trail and temple in the Himalayan kingdom.',
      },
      {
        icon: 'Shield',
        title: 'Authentic Experiences',
        description:
          'No tourist traps. Genuine Bhutanese culture, real communities, meaningful connections.',
      },
      {
        icon: 'Mountain',
        title: 'Sustainable Tourism',
        description:
          'Responsible tourism that respects environment and preserves cultural heritage.',
      },
      {
        icon: 'Clock',
        title: '24/7 Support',
        description:
          'Always available to assist you throughout your journey, from planning to departure.',
      },
    ],
  },
  featured: {
    eyebrow: 'Curated experiences',
    title: 'Featured journeys',
    titleColor: '#9f1239',
    subtitle: 'Our most loved experiences, crafted with care and attention to every detail.',
  },
}

import {
  DEFAULT_SECTION_TITLE_COLOR,
  sanitizeCssColor,
} from '@/lib/hero-title-color'

const ALLOWED_ICONS = new Set(['Heart', 'Shield', 'Mountain', 'Clock', 'Users', 'Compass', 'Star', 'Globe'])

/** Longest-first words used to restore spaces in smashed ALLCAPS CMS titles. */
const TITLE_WORDS = [
  'SUSTAINABLE',
  'EXPERIENCES',
  'PERSONALIZED',
  'EXPERTISE',
  'AUTHENTIC',
  'TOURISM',
  'SUPPORT',
  'ALWAYS',
  'EXPERT',
  'EXTRA',
  'LOCAL',
  'GUIDES',
  'SERVICE',
  'CHOOSE',
  'MILE',
  'HOUR',
  'FROM',
  'YOUR',
  'FOR',
  'THE',
  'AND',
  'OUR',
  'YOU',
  '24/7',
  '24',
  '7',
].sort((a, b) => b.length - a.length || a.localeCompare(b))


const SMASHED_TITLE_FIXES: Record<string, string> = {
  SUSTAINABLETOURISM: 'Sustainable Tourism',
  ALWAYSEXTRAMILEFORSUPPORT: 'Always Extra Mile for Support',
  ALWAYSEXTRAMILEFOR: 'Always Extra Mile for',
  LOCALEXPERTISE: 'Local Expertise',
  AUTHENTICEXPERIENCES: 'Authentic Experiences',
  '247SUPPORT': '24/7 Support',
}

function titleCaseWord(word: string): string {
  if (/^\d/.test(word)) return word
  const lower = word.toLowerCase()
  if (['for', 'and', 'the', 'of', 'to', 'a'].includes(lower)) return lower
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
}

function greedySplitCompact(compact: string): string | null {
  const rest0 = compact.toUpperCase()
  const parts: string[] = []
  let rest = rest0
  while (rest.length > 0) {
    const word = TITLE_WORDS.find((w) => rest.startsWith(w))
    if (!word) return null
    parts.push(word)
    rest = rest.slice(word.length)
  }
  return parts.map(titleCaseWord).join(' ')
}

/**
 * Restore word spaces in Why Choose Us titles (CMS often saves ALLCAPS with no gaps).
 */
export function normalizeDifferentiatorTitle(raw: string): string {
  const trimmed = String(raw || '')
    .replace(/[\u00A0\u2000-\u200B\u202F\uFEFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!trimmed) return trimmed

  const compactKey = trimmed.replace(/[\s/_-]+/g, '').toUpperCase()
  if (SMASHED_TITLE_FIXES[compactKey]) return SMASHED_TITLE_FIXES[compactKey]

  const fromCompact = greedySplitCompact(compactKey)
  if (fromCompact && compactKey.length > 6) return fromCompact

  const spacedCamel = trimmed.replace(/([a-z])([A-Z])/g, '$1 $2')
  return spacedCamel
    .replace(/\bALWAYSEXTRA\b/gi, 'Always Extra')
    .replace(/\bSUSTAINABLETOURISM\b/gi, 'Sustainable Tourism')
    .replace(/\bLOCALEXPERTISE\b/gi, 'Local Expertise')
    .replace(/\bAUTHENTICEXPERIENCES\b/gi, 'Authentic Experiences')
    .replace(/\s+/g, ' ')
    .trim()
}

export function differentiatorTitleWords(raw: string): string[] {
  return normalizeDifferentiatorTitle(raw).split(/\s+/).filter(Boolean)
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value : fallback
}

function mergeItem(raw: unknown, fallback: HomeDifferentiator): HomeDifferentiator {
  const row = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const icon = asString(row.icon, fallback.icon)
  return {
    icon: ALLOWED_ICONS.has(icon) ? icon : fallback.icon,
    title: normalizeDifferentiatorTitle(asString(row.title, fallback.title)),
    description: asString(row.description, fallback.description),
  }
}

function mergeQuickAnswer(raw: unknown, fallback: HomeQuickAnswer): HomeQuickAnswer {
  const row = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  return {
    q: asString(row.q ?? row.question, fallback.q),
    a: asString(row.a ?? row.answer, fallback.a),
  }
}

export function mergeHomeContent(raw: unknown): HomeContent {
  const data = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const diffRaw =
    data.differentiators && typeof data.differentiators === 'object'
      ? (data.differentiators as Record<string, unknown>)
      : {}
  const featuredRaw =
    data.featured && typeof data.featured === 'object'
      ? (data.featured as Record<string, unknown>)
      : {}
  const qaRaw =
    data.quickAnswers && typeof data.quickAnswers === 'object'
      ? (data.quickAnswers as Record<string, unknown>)
      : {}

  const defaultItems = HOME_DEFAULTS.differentiators.items
  const rawItems = Array.isArray(diffRaw.items) ? diffRaw.items : null
  const items =
    rawItems && rawItems.length > 0
      ? rawItems.map((item, i) => mergeItem(item, defaultItems[i % defaultItems.length]))
      : defaultItems

  const defaultQa = HOME_DEFAULTS.quickAnswers.items
  const rawQa = Array.isArray(qaRaw.items) ? qaRaw.items : null
  const qaItems =
    rawQa && rawQa.length > 0
      ? rawQa.map((item, i) => mergeQuickAnswer(item, defaultQa[i % defaultQa.length]))
      : defaultQa

  return {
    quickAnswers: {
      title: asString(qaRaw.title, HOME_DEFAULTS.quickAnswers.title),
      subtitle: asString(qaRaw.subtitle, HOME_DEFAULTS.quickAnswers.subtitle),
      items: qaItems,
    },
    differentiators: {
      eyebrow: asString(diffRaw.eyebrow, HOME_DEFAULTS.differentiators.eyebrow),
      title: asString(diffRaw.title, HOME_DEFAULTS.differentiators.title),
      titleAccent: asString(diffRaw.titleAccent, HOME_DEFAULTS.differentiators.titleAccent),
      items,
    },
    featured: {
      eyebrow: asString(featuredRaw.eyebrow, HOME_DEFAULTS.featured.eyebrow),
      title: asString(featuredRaw.title, HOME_DEFAULTS.featured.title),
      titleColor: sanitizeCssColor(
        typeof featuredRaw.titleColor === 'string' ? featuredRaw.titleColor : null,
        DEFAULT_SECTION_TITLE_COLOR
      ),
      subtitle: asString(featuredRaw.subtitle, HOME_DEFAULTS.featured.subtitle),
    },
  }
}
