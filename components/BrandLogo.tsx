'use client';

import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import {
  BRAND_LOGO_ASPECT,
  brandLogoUrlForVariant,
  resolveBrandLogoSrc,
  resolveBrandLogoSrcSet,
  type BrandLogoVariant,
} from '@/lib/brand-logo';
import { useCompanyBrand } from '@/hooks/use-company-brand';

type BrandLogoProps = {
  /** Largest CSS pixel height this instance will render (for retina srcSet). */
  height?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
  style?: CSSProperties;
  /**
   * Adaptive mark:
   * - light → white + soft halo (hero / transparent nav / dark footer)
   * - dark → charcoal (solid light nav / admin)
   * Custom CRM URL overrides both.
   */
  variant?: BrandLogoVariant;
};

/**
 * Site logo — default is the universal light mark (white + black outline)
 * which stays readable on light and dark backgrounds. Pass variant="dark"
 * for charcoal on light admin surfaces. Custom CRM URL overrides both.
 */
export function BrandLogo({
  height = 48,
  className,
  priority = false,
  alt,
  style,
  variant = 'light',
}: BrandLogoProps) {
  const brand = useCompanyBrand();
  const customUrl = Boolean(brand.logo.url?.trim());
  const width = customUrl ? undefined : Math.round(height * BRAND_LOGO_ASPECT);
  const src = resolveBrandLogoSrc(brand.logo, height, 2, variant);
  const srcSet = resolveBrandLogoSrcSet(brand.logo, height, variant);

  return (
    <>
      {/* Prefetch opposite variant so solid/transparent nav swaps stay instant */}
      {priority && !customUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={brandLogoUrlForVariant(variant === 'light' ? 'dark' : 'light', height, 2)}
          alt=""
          aria-hidden
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          decoding="async"
        />
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        srcSet={srcSet}
        sizes={width ? `${width}px` : `${Math.round(height * 2)}px`}
        width={width}
        height={height}
        alt={alt || brand.name}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        style={style}
        className={cn('w-auto object-contain', className)}
      />
    </>
  );
}
