/** Shared Cloudinary brand logo URLs + nav backdrop (standout plate). */

import type { CSSProperties } from 'react'
import { optimizeCloudinaryUrl } from '@/lib/cloudinary-url'

export const BRAND_LOGO_CLOUD_NAME = 'hckgrdeh'

/** Adaptive variants — light for hero/transparent nav, dark for solid light chrome. */
export type BrandLogoVariant = 'light' | 'dark'

export const BRAND_LOGO_VERSION_LIGHT = 'v1787744084'
export const BRAND_LOGO_VERSION_DARK = 'v1787744085'
export const BRAND_LOGO_PUBLIC_ID_LIGHT = 'wangchuks-logo-light'
export const BRAND_LOGO_PUBLIC_ID_DARK = 'wangchuks-logo-dark'

/** @deprecated use LIGHT ids — kept so old links still resolve (points at light) */
export const BRAND_LOGO_VERSION = BRAND_LOGO_VERSION_LIGHT
export const BRAND_LOGO_PUBLIC_ID = BRAND_LOGO_PUBLIC_ID_LIGHT

/** Intrinsic aspect ratio of the uploaded PNG (width / height). */
export const BRAND_LOGO_ASPECT = 908 / 562

/** Local fallbacks (checked into /public). */
export const BRAND_LOGO_LOCAL_PATH_LIGHT = '/brand/wangchuks-logo-light.png'
export const BRAND_LOGO_LOCAL_PATH_DARK = '/brand/wangchuks-logo-dark.png'
export const BRAND_LOGO_LOCAL_PATH = BRAND_LOGO_LOCAL_PATH_LIGHT

export const DEFAULT_NAV_LOGO_HEIGHT = 44
export const DEFAULT_LOGO_OFFSET_X = 0
/** Keep logo inside the nav bar — hanging into heroes caused contrast failures. */
export const DEFAULT_LOGO_OFFSET_Y = 0
/** Public nav bar is h-12 (48px); keep the mark inside it. */
export const MAX_NAV_LOGO_HEIGHT = 48

export type BrandLogoGlowShape = 'circle' | 'oval' | 'rounded' | 'pill' | 'square'
export type BrandLogoBgMode = 'solid' | 'gradient'

export type BrandLogoSettings = {
  url: string
  publicId: string
  height: number
  offsetX: number
  offsetY: number

  /** Master switch for the standout plate behind the nav logo. */
  glowEnabled: boolean
  glowShape: BrandLogoGlowShape

  /** Solid plate color — main tool so the logo reads over hero photos. */
  bgColor: string
  /** Solid plate opacity 0–100. */
  bgOpacity: number
  /** solid = flat color plate; gradient = soft LED wash. */
  bgMode: BrandLogoBgMode

  /** Gradient colors (used when bgMode = gradient, and for outer glow tint). */
  glowColor: string
  glowColorEnd: string
  glowGradientSpread: number
  glowIntensity: number

  /** Extra padding around the logo inside the shape (px). */
  backdropPadding: number
  /** Corner radius for "rounded" shape (px). */
  backdropRadius: number

  /** Position of the plate vs logo center. */
  glowOffsetX: number
  glowOffsetY: number

  /** Photoshop-style outer glow. */
  outerGlowEnabled: boolean
  outerGlowColor: string
  outerGlowSize: number
  outerGlowIntensity: number

  /** Photoshop-style drop shadow. */
  shadowEnabled: boolean
  shadowColor: string
  shadowBlur: number
  shadowOffsetX: number
  shadowOffsetY: number
  shadowOpacity: number

  /** Soft pulse on the plate (LED feel). */
  pulseEnabled: boolean
}

export const DEFAULT_BRAND_LOGO_SETTINGS: BrandLogoSettings = {
  url: '',
  publicId: BRAND_LOGO_PUBLIC_ID_LIGHT,
  height: DEFAULT_NAV_LOGO_HEIGHT,
  offsetX: DEFAULT_LOGO_OFFSET_X,
  offsetY: DEFAULT_LOGO_OFFSET_Y,
  // Adaptive logos — never add plate/glow wrappers by default
  glowEnabled: false,
  glowShape: 'oval',
  bgColor: '#0c1222',
  bgOpacity: 0,
  bgMode: 'solid',
  glowColor: '#ffffff',
  glowColorEnd: '#94a3b8',
  glowGradientSpread: 55,
  glowIntensity: 0,
  backdropPadding: 0,
  backdropRadius: 16,
  glowOffsetX: 0,
  glowOffsetY: 0,
  outerGlowEnabled: false,
  outerGlowColor: '#0c1222',
  outerGlowSize: 0,
  outerGlowIntensity: 0,
  shadowEnabled: false,
  shadowColor: '#0c1222',
  shadowBlur: 0,
  shadowOffsetX: 0,
  shadowOffsetY: 0,
  shadowOpacity: 0,
  pulseEnabled: false,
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

function asBool(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value
  if (value === 'true') return true
  if (value === 'false') return false
  return fallback
}

function asGlowShape(value: unknown): BrandLogoGlowShape {
  if (value === 'circle' || value === 'oval' || value === 'rounded' || value === 'pill' || value === 'square') {
    return value
  }
  return 'oval'
}

function asBgMode(value: unknown): BrandLogoBgMode {
  return value === 'gradient' ? 'gradient' : 'solid'
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n))
}

/** Normalize a CRM / site_settings blob into BrandLogoSettings. */
export function normalizeBrandLogoSettings(raw: unknown): BrandLogoSettings {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...DEFAULT_BRAND_LOGO_SETTINGS }
  }
  const obj = raw as Record<string, unknown>
  const d = DEFAULT_BRAND_LOGO_SETTINGS

  let url = asString(obj.url ?? obj.logoUrl ?? obj.logo_url)
  let publicId = asString(obj.publicId ?? obj.public_id)

  // Upgrade legacy wordmarks to adaptive defaults
  const legacyIds = ['wangchukstlogo_usxclz', 'wangchuks-logo-white-3d']
  if (legacyIds.some((id) => url.includes(id) || publicId === id)) {
    url = ''
    publicId = BRAND_LOGO_PUBLIC_ID_LIGHT
  }

  return {
    url,
    publicId,
    height: (() => {
      const n = clamp(asNumber(obj.height ?? obj.navHeight, d.height), 24, 200)
      // Legacy oversized marks (57–68) overflowed the 48px nav into the hero
      if (n >= 57 && n <= 72) return DEFAULT_NAV_LOGO_HEIGHT
      return Math.min(n, MAX_NAV_LOGO_HEIGHT)
    })(),
    offsetX: clamp(asNumber(obj.offsetX ?? obj.horizontal, d.offsetX), -200, 200),
    offsetY: (() => {
      const n = clamp(asNumber(obj.offsetY ?? obj.vertical, d.offsetY), -200, 200)
      // Legacy hang (20px) put the mark half into the hero and broke contrast
      return n === 20 ? 0 : n
    })(),
    // Keep logo background fully transparent — do not add plate/glow/CSS shadow
    glowEnabled: false,
    glowShape: asGlowShape(obj.glowShape ?? obj.shape),
    bgColor: asHexColor(obj.bgColor ?? obj.fillColor ?? obj.glowColor, d.bgColor),
    bgOpacity: 0,
    bgMode: asBgMode(obj.bgMode ?? obj.fillMode),
    glowColor: asHexColor(obj.glowColor ?? obj.ledColor, d.glowColor),
    glowColorEnd: asHexColor(obj.glowColorEnd ?? obj.glowGradientEnd, d.glowColorEnd),
    glowGradientSpread: clamp(asNumber(obj.glowGradientSpread ?? obj.gradientSpread, d.glowGradientSpread), 0, 100),
    glowIntensity: 0,
    backdropPadding: 0,
    backdropRadius: clamp(asNumber(obj.backdropRadius ?? obj.radius, d.backdropRadius), 0, 80),
    glowOffsetX: clamp(asNumber(obj.glowOffsetX ?? obj.ledOffsetX, d.glowOffsetX), -120, 120),
    glowOffsetY: clamp(asNumber(obj.glowOffsetY ?? obj.ledOffsetY, d.glowOffsetY), -120, 120),
    outerGlowEnabled: false,
    outerGlowColor: asHexColor(obj.outerGlowColor, d.outerGlowColor),
    outerGlowSize: 0,
    outerGlowIntensity: 0,
    shadowEnabled: false,
    shadowColor: asHexColor(obj.shadowColor, d.shadowColor),
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    shadowOpacity: 0,
    pulseEnabled: false,
  }
}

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
  if (!Number.isFinite(n)) return `rgba(255, 255, 255, ${alpha})`
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`
}

function shapeMetrics(settings: BrandLogoSettings): {
  width: number
  height: number
  borderRadius: string
} {
  const h = settings.height
  const pad = settings.backdropPadding
  const plateH = h + pad * 2
  const logoW = h * BRAND_LOGO_ASPECT
  const plateW = logoW + pad * 2

  switch (settings.glowShape) {
    case 'circle': {
      const size = Math.max(plateH, plateW) * 1.02
      return { width: size, height: size, borderRadius: '50%' }
    }
    case 'oval':
      return { width: plateW * 1.08, height: plateH * 1.05, borderRadius: '50%' }
    case 'pill':
      return { width: plateW, height: plateH, borderRadius: '9999px' }
    case 'square': {
      const size = Math.max(plateH, plateW)
      return { width: size, height: size, borderRadius: '0px' }
    }
    case 'rounded':
    default:
      return {
        width: plateW,
        height: plateH,
        borderRadius: `${settings.backdropRadius}px`,
      }
  }
}

function plateBackground(settings: BrandLogoSettings): string {
  if (settings.bgMode === 'gradient') {
    const t = settings.glowIntensity / 100
    const spread = settings.glowGradientSpread / 100
    const midStop = Math.round(18 + 28 * (1 - spread))
    const edgeStop = Math.round(40 + 35 * spread)
    const fadeStop = Math.round(Math.min(98, edgeStop + 18 + 20 * spread))
    const center = settings.glowColor
    const edge = settings.glowColorEnd
    // Keep a solid-ish core so the logo still has a reading plate
    return [
      `radial-gradient(ellipse at center,`,
      `${hexToRgba(center, Math.max(0.75, 0.95 * t))} 0%,`,
      `${hexToRgba(center, 0.85 * t)} ${midStop}%,`,
      `${hexToRgba(edge, 0.65 * t)} ${edgeStop}%,`,
      `${hexToRgba(edge, 0.15 * t)} ${fadeStop}%`,
      `)`,
    ].join(' ')
  }

  return hexToRgba(settings.bgColor, settings.bgOpacity / 100)
}

function plateBoxShadow(settings: BrandLogoSettings): string {
  const parts: string[] = []

  if (settings.outerGlowEnabled && settings.outerGlowIntensity > 0 && settings.outerGlowSize > 0) {
    const g = settings.outerGlowIntensity / 100
    const size = settings.outerGlowSize
    const c = settings.outerGlowColor
    parts.push(`0 0 ${Math.round(size * 0.45)}px ${hexToRgba(c, 0.95 * g)}`)
    parts.push(`0 0 ${size}px ${hexToRgba(c, 0.65 * g)}`)
    parts.push(`0 0 ${Math.round(size * 1.7)}px ${hexToRgba(c, 0.35 * g)}`)
  }

  if (settings.shadowEnabled && settings.shadowOpacity > 0) {
    const a = settings.shadowOpacity / 100
    parts.push(
      `${settings.shadowOffsetX}px ${settings.shadowOffsetY}px ${settings.shadowBlur}px ${hexToRgba(settings.shadowColor, a)}`
    )
  }

  // Subtle edge so solid plates read on light heroes too
  if (settings.bgMode === 'solid' && settings.bgOpacity > 40) {
    parts.push(`inset 0 0 0 1px ${hexToRgba('#ffffff', 0.35)}`)
  }

  return parts.join(', ')
}

/**
 * CSS for the standout plate behind the logo.
 * Independent of nav solid/transparent styling.
 */
export function brandLogoGlowStyle(settings: BrandLogoSettings): CSSProperties | null {
  if (!settings.glowEnabled) return null

  const { width, height, borderRadius } = shapeMetrics(settings)

  return {
    width,
    height,
    borderRadius,
    background: plateBackground(settings),
    boxShadow: plateBoxShadow(settings) || undefined,
  }
}

/** @deprecated alias — same as brandLogoGlowStyle */
export const brandLogoBackdropStyle = brandLogoGlowStyle

function cloudinaryLogoUrl(
  publicId: string,
  version: string,
  displayHeightPx: number,
  dpr = 2
): string {
  const h = Math.max(1, Math.round(displayHeightPx * dpr))
  const transform = [`c_fit`, `h_${h}`, `q_auto:best`, `f_png`].join(',')
  return `https://res.cloudinary.com/${BRAND_LOGO_CLOUD_NAME}/image/upload/${transform}/${version}/${publicId}.png`
}

/** Default (light) logo URL — hero / transparent nav. */
export function brandLogoUrl(displayHeightPx: number, dpr = 2): string {
  return brandLogoUrlForVariant('light', displayHeightPx, dpr)
}

export function brandLogoUrlForVariant(
  variant: BrandLogoVariant,
  displayHeightPx: number,
  dpr = 2
): string {
  if (variant === 'dark') {
    return cloudinaryLogoUrl(
      BRAND_LOGO_PUBLIC_ID_DARK,
      BRAND_LOGO_VERSION_DARK,
      displayHeightPx,
      dpr
    )
  }
  return cloudinaryLogoUrl(
    BRAND_LOGO_PUBLIC_ID_LIGHT,
    BRAND_LOGO_VERSION_LIGHT,
    displayHeightPx,
    dpr
  )
}

export function brandLogoSrcSet(displayHeightPx: number): string {
  return brandLogoSrcSetForVariant('light', displayHeightPx)
}

export function brandLogoSrcSetForVariant(
  variant: BrandLogoVariant,
  displayHeightPx: number
): string {
  return [1, 2, 3]
    .map((dpr) => `${brandLogoUrlForVariant(variant, displayHeightPx, dpr)} ${dpr}x`)
    .join(', ')
}

/**
 * Resolve logo src.
 * - Custom CRM URL wins for all variants (single upload).
 * - Otherwise adaptive light/dark Cloudinary assets.
 */
export function resolveBrandLogoSrc(
  settings: Pick<BrandLogoSettings, 'url'> | null | undefined,
  displayHeightPx: number,
  dpr = 2,
  variant: BrandLogoVariant = 'light'
): string {
  const custom = settings?.url?.trim()
  if (custom) {
    // Legacy gold / white-3d URLs → adaptive defaults
    if (
      custom.includes('wangchukstlogo_usxclz') ||
      custom.includes('wangchuks-logo-white-3d')
    ) {
      return brandLogoUrlForVariant(variant, displayHeightPx, dpr)
    }
    if (custom.includes('res.cloudinary.com')) {
      const h = Math.max(1, Math.round(displayHeightPx * dpr))
      return optimizeCloudinaryUrl(custom, { height: h, crop: 'fit' }) || custom
    }
    return custom
  }
  return brandLogoUrlForVariant(variant, displayHeightPx, dpr)
}

export function resolveBrandLogoSrcSet(
  settings: Pick<BrandLogoSettings, 'url'> | null | undefined,
  displayHeightPx: number,
  variant: BrandLogoVariant = 'light'
): string | undefined {
  const custom = settings?.url?.trim()
  if (custom) {
    if (
      custom.includes('wangchukstlogo_usxclz') ||
      custom.includes('wangchuks-logo-white-3d')
    ) {
      return brandLogoSrcSetForVariant(variant, displayHeightPx)
    }
    if (!custom.includes('res.cloudinary.com')) return undefined
    return [1, 2, 3]
      .map((dpr) => `${resolveBrandLogoSrc(settings, displayHeightPx, dpr, variant)} ${dpr}x`)
      .join(', ')
  }
  return brandLogoSrcSetForVariant(variant, displayHeightPx)
}
