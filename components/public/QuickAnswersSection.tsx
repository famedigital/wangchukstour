'use client';

import { Card, CardContent } from '@/components/ui/card';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import type { HomeContent } from '@/lib/content/home';

type QuickAnswersSectionProps = {
  content: HomeContent['quickAnswers'];
};

/**
 * Brief Q&A strip below the homepage hero — denser than the contact page block.
 */
export function QuickAnswersSection({ content }: QuickAnswersSectionProps) {
  if (!content.items?.length) return null;

  return (
    <section className="border-b border-border bg-muted/40 py-12 md:py-16">
      <div className="container">
        <ScrollReveal>
          <div className="mb-8 max-w-2xl md:mb-10">
            <h2 className="font-accent text-2xl font-medium tracking-tight md:text-3xl">
              {content.title}
            </h2>
            {content.subtitle ? (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                {content.subtitle}
              </p>
            ) : null}
          </div>
        </ScrollReveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((faq, index) => (
            <ScrollReveal key={`${faq.q}-${index}`} delay={index * 0.05}>
              <Card className="h-full border-border shadow-none">
                <CardContent className="p-4 md:p-5">
                  <h3 className="font-heading mb-1.5 text-sm font-semibold md:text-base">
                    {faq.q}
                  </h3>
                  <p className="text-sm leading-snug text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
