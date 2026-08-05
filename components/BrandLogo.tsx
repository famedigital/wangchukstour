'use client';

import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import {
  BRAND_LOGO_ASPECT,
  resolveBrandLogoSrc,
  resolveBrandLogoSrcSet,
} from '@/lib/brand-logo';
import { useCompanyBrand } from '@/hooks/use-company-brand';

type BrandLogoProps = {
  /** Largest CSS pixel height this instance will render (for retina srcSet). */
  height?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
  style?: CSSProperties;
};

/**
 * Site logo — image from CRM when set, otherwise the default Cloudinary asset.
 * Retina-ready sizing so it stays sharp at small nav sizes.
 */
export function BrandLogo({
  height = 48,
  className,
  priority = false,
  alt,
  style,
}: BrandLogoProps) {
  const brand = useCompanyBrand();
  const customUrl = Boolean(brand.logo.url?.trim());
  const width = customUrl ? undefined : Math.round(height * BRAND_LOGO_ASPECT);
  const src = resolveBrandLogoSrc(brand.logo, height, 2);
  const srcSet = resolveBrandLogoSrcSet(brand.logo, height);

  return (
    // eslint-disable-next-line @next/next/no-img-element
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
  );
}
