'use client';

import { useEffect, useRef, useState } from 'react';
import { TourCard } from '@/components/public/TourCard';
import { cn } from '@/lib/utils';

type TourCardsProps = {
  tours: any[];
};

/**
 * Mobile: horizontal snap — one full-bleed photo card per screen.
 * sm+: responsive grid.
 */
export function TourCards({ tours }: TourCardsProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const width = el.clientWidth;
      if (width <= 0) return;
      setActive(Math.min(Math.max(Math.round(el.scrollLeft / width), 0), tours.length - 1));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [tours.length]);

  const scrollTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  };

  if (!tours.length) return null;

  return (
    <div>
      <div
        ref={scrollerRef}
        className={cn(
          // Mobile carousel
          '-mx-4 flex snap-x snap-mandatory gap-0 overflow-x-auto px-0 pb-1',
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          // Desktop grid
          'sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible md:gap-8 lg:grid-cols-3'
        )}
      >
        {tours.map((tour, index) => (
          <div
            key={tour.id || tour.slug || index}
            className="w-full shrink-0 snap-center px-4 sm:w-auto sm:shrink sm:snap-align-none sm:px-0"
          >
            <TourCard tour={tour} index={index} fillSlide />
          </div>
        ))}
      </div>

      {tours.length > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
          {tours.map((tour, index) => (
            <button
              key={`dot-${tour.id || tour.slug || index}`}
              type="button"
              aria-label={`Show ${tour.title || 'tour'}`}
              aria-current={active === index}
              onClick={() => scrollTo(index)}
              className={cn(
                'size-2 rounded-full transition-colors',
                active === index ? 'bg-primary' : 'bg-muted-foreground/30'
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
