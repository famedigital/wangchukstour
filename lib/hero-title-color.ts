/**
 * Sanitize a CSS color for safe inline styles (hero title, etc.).
 * Allows hex and simple rgb/rgba only.
 */
export function sanitizeCssColor(value?: string | null, fallback = '#c4a35a'): string {
  const raw = String(value || '').trim()
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(raw)) return raw
  if (/^rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(,\s*[\d.]+\s*)?\)$/.test(raw)) return raw
  if (fallback === 'inherit') return 'inherit'
  return fallback
}

/** Brand accent gold — readable on dark hero overlays */
export const DEFAULT_HERO_TITLE_COLOR = '#c4a35a'

/** Brand rose — readable on light homepage section backgrounds */
export const DEFAULT_SECTION_TITLE_COLOR = '#9f1239'

export const HERO_TITLE_COLOR_PRESETS = [
  { label: 'Accent gold', value: '#c4a35a' },
  { label: 'Brand rose', value: '#9f1239' },
  { label: 'White', value: '#ffffff' },
  { label: 'Cream', value: '#faf5eb' },
  { label: 'Sky', value: '#7dd3fc' },
] as const

export const SECTION_TITLE_COLOR_PRESETS = [
  { label: 'Brand rose', value: '#9f1239' },
  { label: 'Accent gold', value: '#c4a35a' },
  { label: 'Near black', value: '#1c1917' },
  { label: 'Deep slate', value: '#334155' },
  { label: 'Forest', value: '#166534' },
] as const
