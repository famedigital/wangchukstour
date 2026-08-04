'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Clock, TrendingUp } from 'lucide-react';
import { formatTourPrice, isTourPriceVisible } from '@/lib/tour-options';
import { normalizeCategoryKey } from '@/lib/tour-category';
import { focalToObjectPosition } from '@/lib/image-focal';
import { cn } from '@/lib/utils';

interface TourCardProps {
  tour: any;
  index: number;
  /** Stretch to fill a snap slide on mobile carousels */
  fillSlide?: boolean;
}

export function TourCard({ tour, index, fillSlide = false }: TourCardProps) {
  const imageUrl =
    tour.hero_image_url || tour.hero_image || tour.thumbnail_url || tour.thumbnail || '/placeholder.jpg';
  const objectPosition = focalToObjectPosition(
    tour.hero_image_focal_x,
    tour.hero_image_focal_y
  );
  const categoryKey = normalizeCategoryKey(tour.category) || 'tour';
  const categoryLabel =
    categoryKey === 'international'
      ? 'International'
      : categoryKey === 'regional'
        ? 'Regional'
        : tour.category || 'Tour';
  const price = tour.price || 0;
  const duration = tour.duration || 0;
  const difficulty = tour.difficulty_level || tour.difficulty || 'easy';
  const tagline = tour.tagline || tour.description || '';

  return (
    <motion.div
      initial={{ opacity: 0.01, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '100px 0px' }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.12), ease: [0.22, 1, 0.36, 1] }}
      className={cn('w-full', fillSlide && 'h-full')}
    >
      {/* Plain shell — no shadcn Card padding that breaks full-bleed media */}
      <div
        className={cn(
          'group relative w-full overflow-hidden rounded-xl ring-1 ring-foreground/10',
          // Tall full-bleed photo on mobile; portrait ratio from sm up
          fillSlide
            ? 'min-h-[28rem] sm:aspect-[3/4] sm:min-h-0'
            : 'aspect-[3/4] min-h-[22rem] sm:min-h-0'
        )}
      >
        <Link
          href={`/tours/${tour.slug}`}
          className="absolute inset-0 block outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {/* FULL photo fills the card */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={tour.title}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition }}
            loading="lazy"
          />

          {/* Text-readability gradient */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20"
          />

          <div className="absolute inset-x-0 top-0 z-[1] p-4">
            <Badge
              variant="secondary"
              className="max-w-[80%] truncate border-0 bg-background/90 text-[10px] font-medium tracking-wide text-foreground uppercase backdrop-blur-sm sm:text-xs"
            >
              {categoryLabel}
            </Badge>
          </div>

          {/* Text overlay on the photo */}
          <div className="absolute inset-x-0 bottom-0 z-[1] flex flex-col gap-2 p-4 text-white sm:p-5">
            <div className="min-w-0 space-y-1">
              <h3 className="font-accent line-clamp-2 text-xl leading-snug font-medium sm:text-2xl">
                {tour.title}
              </h3>
              {tagline ? (
                <p className="line-clamp-2 text-sm leading-relaxed text-white/85">{tagline}</p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-2 border-t border-white/25 pt-3">
              <div className="flex min-w-0 items-center gap-3 text-sm text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-4 shrink-0" />
                  {duration}d
                </span>
                <span className="inline-flex items-center gap-1.5 capitalize">
                  <TrendingUp className="size-4 shrink-0" />
                  {difficulty}
                </span>
              </div>
              {isTourPriceVisible(tour) ? (
                <p className="text-base font-semibold text-white">
                  {formatTourPrice(price, tour.category)}
                </p>
              ) : (
                <p className="text-sm font-medium text-white/85">Contact for price</p>
              )}
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
