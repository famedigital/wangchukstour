'use client';

import { useEffect, useRef, useState } from 'react';
import { Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { TeamMemberAvatar } from '@/components/public/TeamMemberAvatar';
import { cn } from '@/lib/utils';
import type { AboutTeamMember } from '@/lib/content/about';

type TeamMembersProps = {
  members: AboutTeamMember[];
};

export function TeamMembers({ members }: TeamMembersProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const width = el.clientWidth;
      if (width <= 0) return;
      const index = Math.round(el.scrollLeft / width);
      setActive(Math.min(Math.max(index, 0), members.length - 1));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [members.length]);

  const scrollTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        className={cn(
          // Mobile: one full-width card per snap
          '-mx-4 flex snap-x snap-mandatory gap-0 overflow-x-auto px-0 pb-1',
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          // Tablet/desktop: grid
          'md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-3'
        )}
      >
        {members.map((member, index) => (
          <div
            key={`${member.name}-${index}`}
            className="w-full shrink-0 snap-center px-4 md:w-auto md:shrink md:snap-align-none md:px-0"
          >
            <Card className="h-full border-border shadow-none">
              <CardContent className="p-5 text-center sm:p-6">
                <div className="relative mx-auto mb-4 size-28 overflow-hidden rounded-full bg-muted sm:size-28">
                  {member.image ? (
                    <TeamMemberAvatar
                      src={member.image}
                      alt={member.name}
                      className="size-full object-cover"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <Users className="size-10 text-muted-foreground sm:size-12" />
                    </div>
                  )}
                </div>
                <h3 className="font-heading mb-1 text-base font-semibold sm:text-lg">
                  {member.name}
                </h3>
                {member.role ? (
                  <p className="mb-2 text-sm font-medium text-primary">{member.role}</p>
                ) : null}
                {member.bio ? (
                  <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                ) : null}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {members.length > 1 ? (
        <div className="mt-4 flex items-center justify-center gap-2 md:hidden">
          {members.map((member, index) => (
            <button
              key={`dot-${member.name}-${index}`}
              type="button"
              aria-label={`Show ${member.name}`}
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
