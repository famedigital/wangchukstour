/** Shared Cloudinary brand logo URLs (crisp retina delivery). */

export const BRAND_LOGO_CLOUD_NAME = 'hckgrdeh'
export const BRAND_LOGO_VERSION = 'v1782962660'
export const BRAND_LOGO_PUBLIC_ID = 'wangchukstlogo_usxclz'

/** Intrinsic aspect ratio of the uploaded PNG (width / height). */
export const BRAND_LOGO_ASPECT = 859 / 529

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
