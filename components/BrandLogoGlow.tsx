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
    | 'glowOffsetX'
    | 'glowOffsetY'
    | 'height'
  >;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Oval/circle LED halo centered behind the logo.
 * CRM glowOffsetX/Y nudge it independently of the logo/nav position.
 */
export function BrandLogoGlow({ settings, className, style, children }: BrandLogoGlowProps) {
  const glow = brandLogoGlowStyle(settings);
  const ox = settings.glowOffsetX ?? 0;
  const oy = settings.glowOffsetY ?? 0;

  return (
    <span
      className={cn('relative inline-flex items-center justify-center', className)}
      style={style}
    >
      {glow ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-visible"
        >
          <span
            className="block shrink-0 animate-[logo-led-pulse_2.8s_ease-in-out_infinite] will-change-transform"
            style={{
              ...glow,
              // Center on logo box, then apply CRM nudge (independent of logo nav offset)
              marginLeft: ox,
              marginTop: oy,
            }}
          />
        </span>
      ) : null}
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </span>
  );
}
