/** Homepage CMS content — Wangchuks Difference + section headings */

export type HomeDifferentiator = {
  icon: string
  title: string
  description: string
}

export type HomeContent = {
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

  const defaultItems = HOME_DEFAULTS.differentiators.items
  const rawItems = Array.isArray(diffRaw.items) ? diffRaw.items : null
  const items =
    rawItems && rawItems.length > 0
      ? rawItems.map((item, i) => mergeItem(item, defaultItems[i % defaultItems.length]))
      : defaultItems

  return {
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

