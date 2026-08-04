'use client';

import { useEffect, useState, type ComponentType, type SVGProps } from 'react';
import Link from 'next/link';
import { mergeContactContent } from '@/lib/content/contact';
import { FacebookIcon, InstagramIcon } from '@/components/icons/social';

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

type SocialLink = {
  name: string;
  href: string;
  icon: SocialIcon;
};

const DEFAULTS: SocialLink[] = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/wangchuktours',
    icon: FacebookIcon,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/wangchuktours',
    icon: InstagramIcon,
  },
];

function normalizeUrl(url?: string | null): string | null {
  const raw = String(url || '').trim();
  if (!raw || raw === '#') return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw.replace(/^\/+/, '')}`;
}

/**
 * Facebook + Instagram with official-style brand glyphs.
 * Sources: Contact Settings CMS, then SEO / site_settings via /api/social.
 */
export function FooterSocial() {
  const [links, setLinks] = useState<SocialLink[]>(DEFAULTS);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [contactRes, seoRes] = await Promise.all([
          fetch('/api/content?type=contact', { cache: 'no-store' }),
          fetch('/api/social', { cache: 'no-store' }),
        ]);

        const contactJson = contactRes.ok ? await contactRes.json() : null;
        const seoJson = seoRes.ok ? await seoRes.json() : null;
        const merged = mergeContactContent(contactJson?.content);
        const social = merged.socialMedia || {};

        const facebook =
          normalizeUrl(social.facebook) || normalizeUrl(seoJson?.facebook);
        const instagram =
          normalizeUrl(social.instagram) || normalizeUrl(seoJson?.instagram);

        if (cancelled) return;

        const next: SocialLink[] = [];
        if (facebook) {
          next.push({ name: 'Facebook', href: facebook, icon: FacebookIcon });
        }
        if (instagram) {
          next.push({ name: 'Instagram', href: instagram, icon: InstagramIcon });
        }
        setLinks(next.length > 0 ? next : DEFAULTS);
      } catch {
        // keep defaults
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-row flex-wrap items-center gap-2">
      {links.map((social) => {
        const Icon = social.icon;
        return (
          <Link
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="inline-flex items-center gap-2 rounded-full border border-secondary-foreground/15 px-4 py-2 text-sm text-secondary-foreground/85 transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Icon className="size-4 shrink-0" />
            <span className="font-medium">{social.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
