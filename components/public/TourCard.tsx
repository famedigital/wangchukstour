'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, TrendingUp } from 'lucide-react';
import { formatTourPrice, isTourPriceVisible } from '@/lib/tour-options';
import { normalizeCategoryKey } from '@/lib/tour-category';
import { focalToObjectPosition } from '@/lib/image-focal';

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
      className="h-full"
    >
      <Card className="group relative h-full gap-0 overflow-hidden border-0 bg-card p-0 shadow-none ring-1 ring-foreground/10 transition-shadow hover:shadow-md">
        <Link
          href={`/tours/${tour.slug}`}
          className="relative block aspect-[3/4] w-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {/* Full-bleed photo fills the card ratio */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={tour.title}
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            style={{ objectPosition }}
            loading="lazy"
          />

          {/* Readability gradient — shadcn-style overlay on media */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
          />

          <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
            <Badge
              variant="secondary"
              className="max-w-[70%] truncate border-0 bg-background/90 text-[10px] font-medium tracking-wide text-foreground uppercase backdrop-blur-sm sm:text-xs"
            >
              {categoryLabel}
            </Badge>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3 text-white sm:gap-3 sm:p-5">
            <div className="min-w-0 space-y-1 sm:space-y-1.5">
              <h3 className="font-accent line-clamp-2 text-base leading-snug font-medium sm:text-xl md:text-2xl">
                {tour.title}
              </h3>
              {tagline ? (
                <p className="hidden line-clamp-2 text-sm leading-relaxed text-white/80 sm:block">
                  {tagline}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-end justify-between gap-2 border-t border-white/20 pt-2 sm:pt-3">
              <div className="flex min-w-0 items-center gap-2 text-[10px] text-white/85 sm:gap-3 sm:text-xs">
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3 sm:size-3.5" />
                  {duration}d
                </span>
                <span className="hidden items-center gap-1 capitalize sm:inline-flex">
                  <TrendingUp className="size-3.5" />
                  {difficulty}
                </span>
              </div>
              {isTourPriceVisible(tour) ? (
                <p className="text-[11px] font-medium text-white sm:text-sm">
                  {formatTourPrice(price, tour.category)}
                </p>
              ) : (
                <p className="text-[11px] font-medium text-white/80 sm:text-sm">Contact for price</p>
              )}
            </div>
          </div>
        </Link>
      </Card>
    </motion.div>
  );
}
