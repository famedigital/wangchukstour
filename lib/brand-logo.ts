/** Shared Cloudinary brand logo URLs (crisp retina delivery). */

import { optimizeCloudinaryUrl } from '@/lib/cloudinary-url'

export const BRAND_LOGO_CLOUD_NAME = 'hckgrdeh'
export const BRAND_LOGO_VERSION = 'v1782962660'
export const BRAND_LOGO_PUBLIC_ID = 'wangchukstlogo_usxclz'

/** Intrinsic aspect ratio of the uploaded PNG (width / height). */
export const BRAND_LOGO_ASPECT = 859 / 529

/** Default nav logo display height (CSS px) — matches previous overhanging logo. */
export const DEFAULT_NAV_LOGO_HEIGHT = 68

/** Default horizontal offset from natural nav position (px, + = right). */
export const DEFAULT_LOGO_OFFSET_X = 0

/**
 * Default vertical offset from natural nav position (px, + = down).
 * Positive values hang the logo below the thin nav bar.
 */
export const DEFAULT_LOGO_OFFSET_Y = 20

export type BrandLogoSettings = {
  /** Custom logo image URL. Empty/null uses the built-in Cloudinary asset. */
  url: string
  /** Optional Cloudinary public_id when picked from media library. */
  publicId: string
  /** Display height in the public nav (CSS pixels). */
  height: number
  /** Horizontal offset from nav (px). */
  offsetX: number
  /** Vertical offset from nav (px). Positive hangs below the bar. */
  offsetY: number
}

export const DEFAULT_BRAND_LOGO_SETTINGS: BrandLogoSettings = {
  url: '',
  publicId: '',
  height: DEFAULT_NAV_LOGO_HEIGHT,
  offsetX: DEFAULT_LOGO_OFFSET_X,
  offsetY: DEFAULT_LOGO_OFFSET_Y,
}

function asNumber(value: unknown, fallback: number): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value)
    if (Number.isFinite(n)) return n
  }
  return fallback
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

/** Normalize a CRM / site_settings blob into BrandLogoSettings. */
export function normalizeBrandLogoSettings(raw: unknown): BrandLogoSettings {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...DEFAULT_BRAND_LOGO_SETTINGS }
  }
  const obj = raw as Record<string, unknown>
  const height = Math.max(
    24,
    Math.min(200, asNumber(obj.height ?? obj.navHeight, DEFAULT_NAV_LOGO_HEIGHT))
  )
  return {
    url: asString(obj.url ?? obj.logoUrl ?? obj.logo_url),
    publicId: asString(obj.publicId ?? obj.public_id),
    height,
    offsetX: Math.max(-200, Math.min(200, asNumber(obj.offsetX ?? obj.horizontal, DEFAULT_LOGO_OFFSET_X))),
    offsetY: Math.max(-200, Math.min(200, asNumber(obj.offsetY ?? obj.vertical, DEFAULT_LOGO_OFFSET_Y))),
  }
}

/**
 * Build a Cloudinary URL sized for the on-screen CSS height.
 * Uses fit + best quality PNG + light sharpen so downscales stay crisp on retina.
 */
export function brandLogoUrl(displayHeightPx: number, dpr = 2): string {
  const h = Math.max(1, Math.round(displayHeightPx * dpr))
  const transform = [`c_fit`, `h_${h}`, `q_auto:best`, `f_png`, `e_sharpen:50`].join(',')
  return `https://res.cloudinary.com/${BRAND_LOGO_CLOUD_NAME}/image/upload/${transform}/${BRAND_LOGO_VERSION}/${BRAND_LOGO_PUBLIC_ID}.png`
}

export function brandLogoSrcSet(displayHeightPx: number): string {
  return [1, 2, 3]
    .map((dpr) => `${brandLogoUrl(displayHeightPx, dpr)} ${dpr}x`)
    .join(', ')
}

/**
 * Resolve the image URL for a given display height.
 * Custom CMS URLs are optimized when they are Cloudinary; otherwise used as-is.
 */
export function resolveBrandLogoSrc(
  settings: Pick<BrandLogoSettings, 'url'> | null | undefined,
  displayHeightPx: number,
  dpr = 2
): string {
  const custom = settings?.url?.trim()
  if (!custom) return brandLogoUrl(displayHeightPx, dpr)

  if (custom.includes('res.cloudinary.com')) {
    const h = Math.max(1, Math.round(displayHeightPx * dpr))
    return optimizeCloudinaryUrl(custom, { height: h, crop: 'fit' }) || custom
  }
  return custom
}

export function resolveBrandLogoSrcSet(
  settings: Pick<BrandLogoSettings, 'url'> | null | undefined,
  displayHeightPx: number
): string | undefined {
  const custom = settings?.url?.trim()
  if (!custom) return brandLogoSrcSet(displayHeightPx)
  if (!custom.includes('res.cloudinary.com')) return undefined
  return [1, 2, 3]
    .map((dpr) => `${resolveBrandLogoSrc(settings, displayHeightPx, dpr)} ${dpr}x`)
    .join(', ')
}
