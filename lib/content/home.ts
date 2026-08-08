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

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value : fallback
}

function mergeItem(raw: unknown, fallback: HomeDifferentiator): HomeDifferentiator {
  const row = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const icon = asString(row.icon, fallback.icon)
  return {
    icon: ALLOWED_ICONS.has(icon) ? icon : fallback.icon,
    title: asString(row.title, fallback.title),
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
