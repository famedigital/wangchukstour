'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, TrendingUp } from 'lucide-react';
import { formatTourPrice, isTourPriceVisible } from '@/lib/tour-options';
import { normalizeCategoryKey } from '@/lib/tour-category';
import { focalToObjectPosition } from '@/lib/image-focal';
import { cn } from '@/lib/utils';

interface TourCardProps {
  tour: any;
  index: number;
}

export function TourCard({ tour, index }: TourCardProps) {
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
      className="w-full"
    >
      <Card
        className={cn(
          'group relative aspect-[3/4] w-full gap-0 overflow-hidden border-0 p-0 py-0 shadow-none',
          'ring-1 ring-foreground/10 transition-shadow hover:shadow-md'
        )}
      >
        <Link
          href={`/tours/${tour.slug}`}
          className="absolute inset-0 block outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {/* Full-bleed photo — fills entire card */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={tour.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={{ objectPosition }}
            loading="lazy"
          />

          {/* Gradient for text readability */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15"
          />

          <div className="absolute inset-x-0 top-0 z-[1] flex items-start p-3 sm:p-4">
            <Badge
              variant="secondary"
              className="max-w-[75%] truncate border-0 bg-background/90 text-[10px] font-medium tracking-wide text-foreground uppercase backdrop-blur-sm sm:text-xs"
            >
              {categoryLabel}
            </Badge>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-[1] flex flex-col gap-1.5 p-3 text-white sm:gap-3 sm:p-5">
            <div className="min-w-0 space-y-1">
              <h3 className="font-accent line-clamp-2 text-lg leading-snug font-medium sm:text-xl md:text-2xl">
                {tour.title}
              </h3>
              {tagline ? (
                <p className="line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {tagline}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-2 border-t border-white/25 pt-2 sm:pt-3">
              <div className="flex min-w-0 items-center gap-2.5 text-xs text-white/90 sm:text-sm">
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5 shrink-0" />
                  {duration}d
                </span>
                <span className="inline-flex items-center gap-1 capitalize">
                  <TrendingUp className="size-3.5 shrink-0" />
                  {difficulty}
                </span>
              </div>
              {isTourPriceVisible(tour) ? (
                <p className="text-sm font-medium text-white sm:text-base">
                  {formatTourPrice(price, tour.category)}
                </p>
              ) : (
                <p className="text-sm font-medium text-white/85 sm:text-base">Contact for price</p>
              )}
            </div>
          </div>
        </Link>
      </Card>
    </motion.div>
  );
}
