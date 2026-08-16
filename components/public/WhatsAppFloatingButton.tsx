'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { useWhatsAppHref } from '@/hooks/use-whatsapp-link';
import { cn } from '@/lib/utils';

/**
 * Desktop-only WhatsApp FAB. Mobile uses the bottom tab in Navigation.
 */
export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const whatsappHref = useWhatsAppHref();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={cn(
        'fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full',
        'bg-[#25D366] text-white shadow-lg transition-transform duration-200',
        'hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-[#25D366]/60 focus-visible:ring-offset-2 lg:flex'
      )}
    >
      <MessageCircle className="size-7" strokeWidth={2} />
    </a>
  );
}
