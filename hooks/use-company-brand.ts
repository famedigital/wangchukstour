'use client';

import { useEffect, useState } from 'react';
import {
  DEFAULT_COMPANY_NAME,
  DEFAULT_COMPANY_TAGLINE,
  normalizeCompanyName,
} from '@/lib/brand-defaults';
import {
  DEFAULT_BRAND_LOGO_SETTINGS,
  normalizeBrandLogoSettings,
  type BrandLogoSettings,
} from '@/lib/brand-logo';

type BrandInfo = {
  name: string;
  tagline: string;
  logo: BrandLogoSettings;
};

/**
 * Client hook — company name + logo from CRM (Admin → Logo / SEO).
 * Starts with canonical defaults so legacy CRM values don't flash wrong.
 */
export function useCompanyBrand(): BrandInfo {
  const [brand, setBrand] = useState<BrandInfo>({
    name: DEFAULT_COMPANY_NAME,
    tagline: DEFAULT_COMPANY_TAGLINE,
    logo: { ...DEFAULT_BRAND_LOGO_SETTINGS },
  });

  useEffect(() => {
    let cancelled = false;
    fetch('/api/brand', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setBrand({
          name: normalizeCompanyName(data.name),
          tagline:
            String(data.tagline || DEFAULT_COMPANY_TAGLINE).trim() || DEFAULT_COMPANY_TAGLINE,
          logo: normalizeBrandLogoSettings(data.logo),
        });
      })
      .catch(() => {
        /* keep defaults */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return brand;
}
