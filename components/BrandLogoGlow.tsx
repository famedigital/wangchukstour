'use client';

import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  brandLogoGlowStyle,
  type BrandLogoSettings,
} from '@/lib/brand-logo';

type BrandLogoGlowProps = {
  settings: Pick<
    BrandLogoSettings,
    | 'glowEnabled'
    | 'glowShape'
    | 'glowColor'
    | 'glowColorEnd'
    | 'glowGradientSpread'
    | 'glowIntensity'
    | 'height'
  >;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Oval/circle LED halo behind the logo.
 * Visual only — does not depend on nav bar solid/transparent state.
 */
export function BrandLogoGlow({ settings, className, style, children }: BrandLogoGlowProps) {
  const glow = brandLogoGlowStyle(settings);

  return (
    <span className={cn('relative inline-flex items-center justify-center', className)} style={style}>
      {glow ? (
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 animate-[logo-led-pulse_2.8s_ease-in-out_infinite]"
          style={glow}
        />
      ) : null}
      <span className="relative z-10 inline-flex">{children}</span>
    </span>
  );
}
