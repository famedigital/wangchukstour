'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Users,
  Book,
  MessageCircle,
  ChevronDown,
  LogIn,
  Menu,
  X,
} from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useWhatsAppHref } from '@/hooks/use-whatsapp-link';
import { BrandLogo } from '@/components/BrandLogo';
import { BrandLogoGlow } from '@/components/BrandLogoGlow';
import { useCompanyBrand } from '@/hooks/use-company-brand';

const baseNavLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'About', href: '/about', icon: Users },
  { name: 'Blog', href: '/blog', icon: Book },
  { name: 'Contact', href: '/contact', icon: MessageCircle },
];

type TourCategory = { name: string; slug: string };

export function Navigation({ forceSolid = false }: { forceSolid?: boolean }) {
  const pathname = usePathname();
  const whatsappHref = useWhatsAppHref();
  const brand = useCompanyBrand();
  const mobileNav = brand.mobileNav;
  const isTopMobile = mobileNav.style === 'top';

  const logoHeight = brand.logo.height;
  const logoOffsetX = brand.logo.offsetX;
  const logoOffsetY = brand.logo.offsetY;

  const mobileLogoHeight = mobileNav.logoHeight;
  const mobileLogoOffsetX = mobileNav.logoOffsetX;
  const mobileLogoOffsetY = mobileNav.logoOffsetY;

  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [tourCategories, setTourCategories] = useState<TourCategory[]>([]);
  const [toursOpen, setToursOpen] = useState(false);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setScrolled(window.scrollY > 50);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('/api/tour-categories')
      .then((r) => r.json())
      .then((data) => setTourCategories(data.categories || []))
      .catch(() =>
        setTourCategories([
          { name: 'International Tour', slug: 'international' },
          { name: 'Regional Tour', slug: 'regional' },
        ])
      );
  }, []);

  // Tell CSS which mobile nav mode is active (bottom padding, etc.)
  useEffect(() => {
    document.documentElement.dataset.mobileNav = mobileNav.style;
    return () => {
      delete document.documentElement.dataset.mobileNav;
    };
  }, [mobileNav.style]);

  // Lock body scroll when burger drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  // Close drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileToursOpen(false);
  }, [pathname]);

  const isToursActive = pathname === '/tours' || pathname.startsWith('/tours');
  const navSolid = forceSolid || !mounted || scrolled;

  const desktopLink = (active?: boolean) =>
    cn(
      'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
      navSolid
        ? active
          ? 'text-primary'
          : 'text-foreground/75 hover:text-foreground'
        : active
          ? 'text-white'
          : 'text-white/85 hover:text-white'
    );

  return (
    <>
      {/* Desktop nav */}
      <nav
        className={cn(
          'fixed top-0 right-0 left-0 z-50 hidden overflow-visible transition-[background-color,box-shadow,backdrop-filter,border-color] duration-300 lg:block',
          navSolid
            ? 'border-b border-border/50 bg-background/80 shadow-sm backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="container flex h-12 items-center justify-between">
          <Link
            href="/"
            className="group relative z-[60] flex items-end self-end"
            aria-label="Home"
            style={{
              transform: `translate(${logoOffsetX}px, ${logoOffsetY}px)`,
            }}
          >
            <BrandLogoGlow settings={brand.logo}>
              <BrandLogo
                height={logoHeight}
                priority
                variant={navSolid ? 'dark' : 'light'}
                className={cn(
                  'w-auto transition-opacity duration-300 group-hover:opacity-90',
                  !navSolid &&
                    '[filter:drop-shadow(0_0_1px_rgba(0,0,0,1))_drop-shadow(0_0_2px_rgba(0,0,0,0.95))_drop-shadow(0_2px_6px_rgba(0,0,0,0.75))]'
                )}
                style={{ height: logoHeight }}
              />
            </BrandLogoGlow>
          </Link>

          <div className="flex items-center gap-0.5">
            <Link href="/" className={desktopLink(pathname === '/')}>
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setToursOpen(true)}
              onMouseLeave={() => setToursOpen(false)}
            >
              <button
                type="button"
                className={cn(desktopLink(isToursActive), 'inline-flex items-center gap-1')}
                onClick={() => setToursOpen((v) => !v)}
              >
                Tours{' '}
                <ChevronDown className={cn('size-3.5 transition-transform', toursOpen && 'rotate-180')} />
              </button>
              {toursOpen && (
                <div className="absolute top-full left-0 min-w-[13rem] pt-2">
                  <div className="overflow-hidden rounded-lg border border-border bg-card/95 py-1.5 shadow-lg backdrop-blur-xl">
                    <Link
                      href="/tours"
                      className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary"
                    >
                      All Tours
                    </Link>
                    {tourCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/tours?category=${cat.slug}`}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-muted hover:text-primary"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {baseNavLinks
              .filter((l) => l.name !== 'Home')
              .map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={desktopLink(
                    link.href === '/blog'
                      ? pathname?.startsWith('/blog')
                      : pathname === link.href
                  )}
                >
                  {link.name}
                </Link>
              ))}

            <Link
              href="/admin/login"
              aria-label="Admin login"
              title="Login"
              className={cn(
                desktopLink(pathname?.startsWith('/admin')),
                'ml-2 inline-flex size-8 items-center justify-center p-0'
              )}
            >
              <LogIn className="size-4" />
            </Link>

            <Link
              href="/contact#contact-form"
              className={cn(buttonVariants({ size: 'sm' }), 'ml-2')}
            >
              Get Quote
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile: top bar with burger + logo (+ company name) */}
      {isTopMobile ? (
        <>
          <nav
            className={cn(
              'fixed top-0 right-0 left-0 z-50 overflow-visible transition-[background-color,box-shadow,backdrop-filter,border-color] duration-300 lg:hidden',
              navSolid || mobileMenuOpen
                ? 'border-b border-border/50 bg-background/90 shadow-sm backdrop-blur-xl'
                : 'border-b border-transparent bg-transparent'
            )}
          >
            <div className="container flex h-14 items-center justify-between gap-2">
              <Link
                href="/"
                className="group relative z-[60] flex min-w-0 items-center gap-2.5"
                aria-label="Home"
              >
                <span
                  className="relative inline-flex shrink-0 items-center justify-center"
                  style={{
                    transform: `translate(${mobileLogoOffsetX}px, ${mobileLogoOffsetY}px)`,
                  }}
                >
                  <BrandLogo
                    height={mobileLogoHeight}
                    priority
                    variant={navSolid || mobileMenuOpen ? 'dark' : 'light'}
                    className={cn(
                      'w-auto',
                      !(navSolid || mobileMenuOpen) &&
                        '[filter:drop-shadow(0_0_1px_rgba(0,0,0,1))_drop-shadow(0_0_2px_rgba(0,0,0,0.95))_drop-shadow(0_2px_6px_rgba(0,0,0,0.75))]'
                    )}
                    style={{ height: mobileLogoHeight }}
                  />
                </span>
                {mobileNav.showCompanyName ? (
                  <span
                    className={cn(
                      'truncate font-heading text-sm font-semibold leading-tight',
                      navSolid || mobileMenuOpen ? 'text-foreground' : 'text-white drop-shadow'
                    )}
                  >
                    {brand.name}
                  </span>
                ) : null}
              </Link>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className={cn(
                  'inline-flex size-10 shrink-0 items-center justify-center rounded-md transition-colors',
                  navSolid || mobileMenuOpen
                    ? 'text-foreground hover:bg-muted'
                    : 'text-white hover:bg-white/15'
                )}
              >
                {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </nav>

          {mobileMenuOpen ? (
            <div className="fixed inset-0 z-[55] lg:hidden">
              <button
                type="button"
                aria-label="Close menu"
                className="absolute inset-0 bg-black/40"
                onClick={() => setMobileMenuOpen(false)}
              />
              <div className="absolute top-14 right-0 bottom-0 left-0 overflow-y-auto bg-background shadow-xl">
                <div className="container space-y-1 py-4">
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'block rounded-md px-4 py-3 text-base font-medium',
                      pathname === '/' ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'
                    )}
                  >
                    Home
                  </Link>

                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileToursOpen((v) => !v)}
                      className={cn(
                        'flex w-full items-center justify-between rounded-md px-4 py-3 text-left text-base font-medium',
                        isToursActive || mobileToursOpen
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground hover:bg-muted'
                      )}
                    >
                      Tours
                      <ChevronDown
                        className={cn('size-4 transition-transform', mobileToursOpen && 'rotate-180')}
                      />
                    </button>
                    {mobileToursOpen ? (
                      <div className="mb-1 ml-3 space-y-0.5 border-l border-border pl-3">
                        <Link
                          href="/tours"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block rounded-md px-3 py-2.5 text-sm text-foreground/80 hover:bg-muted hover:text-primary"
                        >
                          All Tours
                        </Link>
                        {tourCategories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/tours?category=${cat.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2.5 text-sm text-foreground/80 hover:bg-muted hover:text-primary"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {baseNavLinks
                    .filter((l) => l.name !== 'Home')
                    .map((link) => {
                      const active =
                        link.href === '/blog'
                          ? pathname?.startsWith('/blog')
                          : pathname === link.href;
                      return (
                        <Link
                          key={link.name}
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            'block rounded-md px-4 py-3 text-base font-medium',
                            active ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted'
                          )}
                        >
                          {link.name}
                        </Link>
                      );
                    })}

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-md px-4 py-3 text-base font-medium text-primary hover:bg-primary/10"
                  >
                    <MessageCircle className="size-5" />
                    WhatsApp
                  </a>

                  <Link
                    href="/contact#contact-form"
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(buttonVariants(), 'mt-3 w-full')}
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </>
      ) : (
        /* Mobile: app-style footer menu */
        <div className="safe-area-inset-bottom fixed right-0 bottom-0 left-0 z-50 border-t border-border bg-background/90 shadow-[0_-4px_24px_rgba(0,0,0,0.04)] backdrop-blur-xl lg:hidden">
          {mobileToursOpen && (
            <div className="grid grid-cols-2 gap-2 border-b border-border bg-card px-3 py-2.5">
              <Link
                href="/tours"
                onClick={() => setMobileToursOpen(false)}
                className="flex min-h-11 items-center justify-center rounded-md bg-muted text-sm font-medium text-foreground"
              >
                All Tours
              </Link>
              {tourCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/tours?category=${cat.slug}`}
                  onClick={() => setMobileToursOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-md bg-muted px-2 text-center text-sm font-medium text-foreground"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
          <div className="mx-auto flex max-w-lg flex-row">
            <Link href="/" className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-2.5">
              <Home className={cn('mb-0.5 size-5', pathname === '/' ? 'text-primary' : 'text-muted-foreground')} />
              <span
                className={cn(
                  'text-[10px] font-semibold',
                  pathname === '/' ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                Home
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileToursOpen((v) => !v)}
              className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-2.5"
            >
              <Compass
                className={cn(
                  'mb-0.5 size-5',
                  isToursActive || mobileToursOpen ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              <span
                className={cn(
                  'text-[10px] font-semibold',
                  isToursActive || mobileToursOpen ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                Tours
              </span>
            </button>
            <Link href="/about" className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-2.5">
              <Users
                className={cn('mb-0.5 size-5', pathname === '/about' ? 'text-primary' : 'text-muted-foreground')}
              />
              <span
                className={cn(
                  'text-[10px] font-semibold',
                  pathname === '/about' ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                About
              </span>
            </Link>
            <Link href="/blog" className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-2.5">
              <Book
                className={cn(
                  'mb-0.5 size-5',
                  pathname?.startsWith('/blog') ? 'text-primary' : 'text-muted-foreground'
                )}
              />
              <span
                className={cn(
                  'text-[10px] font-semibold',
                  pathname?.startsWith('/blog') ? 'text-primary' : 'text-muted-foreground'
                )}
              >
                Blog
              </span>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-2.5"
            >
              <MessageCircle className="mb-0.5 size-5 text-primary" />
              <span className="text-[10px] font-semibold text-primary">WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
