import Link from 'next/link';
import { Navigation } from '@/components/public/Navigation';
import { Footer } from '@/components/public/Footer';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { parseLegalBody, type LegalPageContent } from '@/lib/content/legal';

export function LegalPageView({
  content,
  company,
}: {
  content: LegalPageContent;
  company: string;
}) {
  const lastUpdated =
    content.lastUpdated?.trim() ||
    new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navigation forceSolid />

      <main className="flex-1 pt-16 xl:pt-[4.5rem]">
        <section className="relative border-b border-border bg-gradient-to-br from-gray-50 to-gray-100 py-16 md:py-20">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="font-heading mb-4 text-4xl font-bold text-foreground md:text-5xl">
                {content.title}
              </h1>
              <p className="text-lg text-muted-foreground">Last updated: {lastUpdated}</p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <div className="mx-auto max-w-4xl">
              <div className="space-y-8">
                {content.sections.map((section, index) => {
                  const blocks = parseLegalBody(section.body, company);
                  return (
                    <div key={`${section.title}-${index}`}>
                      <h2 className="font-heading mb-4 text-2xl font-bold text-foreground">
                        {section.title}
                      </h2>
                      <div className="space-y-3">
                        {blocks.map((block, bi) =>
                          block.type === 'ul' ? (
                            <ul
                              key={bi}
                              className="space-y-2 text-foreground/80"
                            >
                              {block.items.map((item, ii) => (
                                <li key={ii}>• {item}</li>
                              ))}
                            </ul>
                          ) : (
                            <p key={bi} className="leading-relaxed text-gray-700">
                              {block.text}
                            </p>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-900 py-16">
          <div className="container mx-auto px-6 text-center md:px-12 lg:px-16">
            <h2 className="font-heading mb-3 text-2xl font-bold text-white md:text-3xl">
              {content.cta.title}
            </h2>
            <p className="mx-auto mb-6 max-w-xl text-sm text-white/80 md:text-base">
              {content.cta.subtitle}
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact">
                <MagneticButton
                  className="rounded-lg px-6 py-3 text-sm font-medium"
                  style={{
                    background: 'var(--primary)',
                    color: '#FFFFFF',
                  }}
                >
                  Contact Us
                </MagneticButton>
              </Link>
              <Link href="/tours">
                <MagneticButton className="rounded-lg border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm">
                  View Tours
                </MagneticButton>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
