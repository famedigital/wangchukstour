/** Shared Cloudinary brand logo URLs (crisp retina delivery). */

import type { CSSProperties } from 'react'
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

export const DEFAULT_LOGO_GLOW_COLOR = '#fff6e0'
export const DEFAULT_LOGO_GLOW_COLOR_END = '#c4a35a'
export const DEFAULT_LOGO_GLOW_INTENSITY = 65
export const DEFAULT_LOGO_GLOW_GRADIENT_SPREAD = 55
/** Glow position relative to logo center (px). */
export const DEFAULT_LOGO_GLOW_OFFSET_X = 0
export const DEFAULT_LOGO_GLOW_OFFSET_Y = 0

export type BrandLogoGlowShape = 'circle' | 'oval'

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
  /** Soft LED / halo behind the logo (nav only; independent of nav bar style). */
  glowEnabled: boolean
  glowShape: BrandLogoGlowShape
  /** Gradient center / core color (hex). */
  glowColor: string
  /** Gradient outer / edge color (hex). */
  glowColorEnd: string
  /** How wide the gradient softens outward (0–100). */
  glowGradientSpread: number
  /** Glow strength 0–100. */
  glowIntensity: number
  /** LED glow horizontal nudge vs logo center (px). */
  glowOffsetX: number
  /** LED glow vertical nudge vs logo center (px). */
  glowOffsetY: number
}

export const DEFAULT_BRAND_LOGO_SETTINGS: BrandLogoSettings = {
  url: '',
  publicId: '',
  height: DEFAULT_NAV_LOGO_HEIGHT,
  offsetX: DEFAULT_LOGO_OFFSET_X,
  offsetY: DEFAULT_LOGO_OFFSET_Y,
  glowEnabled: true,
  glowShape: 'oval',
  glowColor: DEFAULT_LOGO_GLOW_COLOR,
  glowColorEnd: DEFAULT_LOGO_GLOW_COLOR_END,
  glowGradientSpread: DEFAULT_LOGO_GLOW_GRADIENT_SPREAD,
  glowIntensity: DEFAULT_LOGO_GLOW_INTENSITY,
  glowOffsetX: DEFAULT_LOGO_GLOW_OFFSET_X,
  glowOffsetY: DEFAULT_LOGO_GLOW_OFFSET_Y,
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

function asHexColor(value: unknown, fallback: string): string {
  const raw = asString(value)
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(raw)) return raw
  return fallback
}

function asGlowShape(value: unknown): BrandLogoGlowShape {
  return value === 'circle' ? 'circle' : 'oval'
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
  const glowEnabled =
    typeof obj.glowEnabled === 'boolean'
      ? obj.glowEnabled
      : obj.glowEnabled === 'false'
        ? false
        : DEFAULT_BRAND_LOGO_SETTINGS.glowEnabled

  return {
    url: asString(obj.url ?? obj.logoUrl ?? obj.logo_url),
    publicId: asString(obj.publicId ?? obj.public_id),
    height,
    offsetX: Math.max(-200, Math.min(200, asNumber(obj.offsetX ?? obj.horizontal, DEFAULT_LOGO_OFFSET_X))),
    offsetY: Math.max(-200, Math.min(200, asNumber(obj.offsetY ?? obj.vertical, DEFAULT_LOGO_OFFSET_Y))),
    glowEnabled,
    glowShape: asGlowShape(obj.glowShape ?? obj.shape),
    glowColor: asHexColor(obj.glowColor ?? obj.ledColor, DEFAULT_LOGO_GLOW_COLOR),
    glowColorEnd: asHexColor(
      obj.glowColorEnd ?? obj.glowGradientEnd ?? obj.ledColorEnd,
      DEFAULT_LOGO_GLOW_COLOR_END
    ),
    glowGradientSpread: Math.max(
      0,
      Math.min(
        100,
        asNumber(obj.glowGradientSpread ?? obj.gradientSpread, DEFAULT_LOGO_GLOW_GRADIENT_SPREAD)
      )
    ),
    glowIntensity: Math.max(
      0,
      Math.min(100, asNumber(obj.glowIntensity ?? obj.ledIntensity, DEFAULT_LOGO_GLOW_INTENSITY))
    ),
    glowOffsetX: Math.max(
      -120,
      Math.min(120, asNumber(obj.glowOffsetX ?? obj.ledOffsetX, DEFAULT_LOGO_GLOW_OFFSET_X))
    ),
    glowOffsetY: Math.max(
      -120,
      Math.min(120, asNumber(obj.glowOffsetY ?? obj.ledOffsetY, DEFAULT_LOGO_GLOW_OFFSET_Y))
    ),
  }
}

/** Convert #rgb / #rrggbb to rgba() string. */
export function hexToRgba(hex: string, alpha: number): string {
  const raw = hex.replace('#', '')
  const full =
    raw.length === 3
      ? raw
          .split('')
          .map((c) => c + c)
          .join('')
      : raw.slice(0, 6)
  const n = Number.parseInt(full, 16)
  if (!Number.isFinite(n)) return `rgba(255, 246, 224, ${alpha})`
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`
}

/**
 * CSS for the LED / oval halo behind the logo.
 * Independent of nav solid/transparent styling.
 */
export function brandLogoGlowStyle(
  settings: Pick<
    BrandLogoSettings,
    | 'glowEnabled'
    | 'glowShape'
    | 'glowColor'
    | 'glowColorEnd'
    | 'glowGradientSpread'
    | 'glowIntensity'
    | 'height'
  >
): CSSProperties | null {
  if (!settings.glowEnabled || settings.glowIntensity <= 0) return null

  const t = settings.glowIntensity / 100
  const spread = Math.max(0, Math.min(100, settings.glowGradientSpread ?? DEFAULT_LOGO_GLOW_GRADIENT_SPREAD)) / 100
  const h = settings.height
  const isCircle = settings.glowShape === 'circle'
  const size = isCircle ? h * 1.35 : h * 1.15
  const width = isCircle ? size : size * BRAND_LOGO_ASPECT * 1.05
  const center = settings.glowColor || DEFAULT_LOGO_GLOW_COLOR
  const edge = settings.glowColorEnd || DEFAULT_LOGO_GLOW_COLOR_END

  // Tighter spread = denser core; wider = softer fade to the edge color then transparent
  const midStop = Math.round(18 + 28 * (1 - spread))
  const edgeStop = Math.round(40 + 35 * spread)
  const fadeStop = Math.round(Math.min(96, edgeStop + 18 + 20 * spread))

  return {
    width,
    height: size,
    borderRadius: '50%',
    background: [
      `radial-gradient(ellipse at center,`,
      `${hexToRgba(center, 0.98 * t)} 0%,`,
      `${hexToRgba(center, 0.72 * t)} ${midStop}%,`,
      `${hexToRgba(edge, 0.55 * t)} ${edgeStop}%,`,
      `${hexToRgba(edge, 0)} ${fadeStop}%`,
      `)`,
    ].join(' '),
    boxShadow: [
      `0 0 ${8 + 16 * t}px ${hexToRgba(center, 0.8 * t)}`,
      `0 0 ${18 + 36 * t}px ${hexToRgba(edge, 0.5 * t)}`,
      `0 0 ${32 + 56 * t}px ${hexToRgba(edge, 0.25 * t)}`,
    ].join(', '),
    filter: `blur(${1 + 2.5 * t}px)`,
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
