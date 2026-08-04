'use client';

import { cn } from '@/lib/utils';
import {
  BRAND_LOGO_ASPECT,
  brandLogoSrcSet,
  brandLogoUrl,
} from '@/lib/brand-logo';
import { useCompanyBrand } from '@/hooks/use-company-brand';

type BrandLogoProps = {
  /** Largest CSS pixel height this instance will render (for retina srcSet). */
  height?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
};

/**
 * Site logo with retina-ready Cloudinary URLs so it stays sharp at small nav sizes.
 */
export function BrandLogo({
  height = 48,
  className,
  priority = false,
  alt,
}: BrandLogoProps) {
  const brand = useCompanyBrand();
  const width = Math.round(height * BRAND_LOGO_ASPECT);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={brandLogoUrl(height, 2)}
      srcSet={brandLogoSrcSet(height)}
      sizes={`${width}px`}
      width={width}
      height={height}
      alt={alt || brand.name}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
      className={cn('w-auto object-contain', className)}
    />
  );
}
