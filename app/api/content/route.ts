import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { mergeAboutContent } from '@/lib/content/about';
import {
  CONTACT_DEFAULTS,
  CONTACT_INFO_DEFAULTS,
  mergeContactContent,
} from '@/lib/content/contact';
import { mergeHomeContent } from '@/lib/content/home';
import {
  mergeLegalContent,
  PRIVACY_DEFAULTS,
  TERMS_DEFAULTS,
  withContactDetails,
} from '@/lib/content/legal';

export const dynamic = 'force-dynamic';

async function resolveContactInfo(supabase: Awaited<ReturnType<typeof createClient>> | null) {
  if (!supabase) return CONTACT_INFO_DEFAULTS;
  try {
    let { data, error } = await supabase
      .from('content_pages')
      .select('content')
      .eq('page_type', 'contact')
      .eq('is_active', true)
      .maybeSingle();

    if (error || !data?.content) {
      const fallback = await supabase
        .from('content_pages')
        .select('content')
        .eq('page_type', 'contact')
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      data = fallback.data;
    }

    return mergeContactContent(data?.content ?? null).contactInfo;
  } catch {
    return CONTACT_INFO_DEFAULTS;
  }
}

// GET /api/content - Public endpoint to fetch active page content
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const pageType = searchParams.get('type'); // 'about', 'contact', 'faq', 'travel-info'

    if (!pageType) {
      return NextResponse.json({ error: 'Page type is required' }, { status: 400 });
    }

    let supabase;
    try {
      supabase = await createClient();
    } catch (error) {
      console.error('Supabase connection error, using default content:', error);
      const content = await normalizePublicContent(pageType, null, null);
      return NextResponse.json({
        content,
        metadata: {},
      });
    }

    let { data, error } = await supabase
      .from('content_pages')
      .select('content, metadata')
      .eq('page_type', pageType)
      .eq('is_active', true)
      .maybeSingle();

    // Fall back if is_active filter misses a saved row
    if (error || !data?.content) {
      const fallback = await supabase
        .from('content_pages')
        .select('content, metadata')
        .eq('page_type', pageType)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (fallback.data?.content) {
        data = fallback.data;
        error = null;
      }
    }

    if (error || !data?.content) {
      console.log('No CMS content found, using defaults:', error?.message);
      const content = await normalizePublicContent(pageType, null, supabase);
      return NextResponse.json({
        content,
        metadata: {},
      });
    }

    const content = await normalizePublicContent(pageType, data.content, supabase);
    return NextResponse.json(
      {
        content,
        metadata: data.metadata || {},
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching public content:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function normalizePublicContent(
  pageType: string,
  raw: unknown,
  supabase: Awaited<ReturnType<typeof createClient>> | null
) {
  if (pageType === 'about') {
    return mergeAboutContent(raw);
  }
  if (pageType === 'contact') {
    return mergeContactContent(raw);
  }
  if (pageType === 'home') {
    return mergeHomeContent(raw);
  }
  if (pageType === 'privacy' || pageType === 'terms') {
    const defaults = pageType === 'privacy' ? PRIVACY_DEFAULTS : TERMS_DEFAULTS;
    const contact = await resolveContactInfo(supabase);
    return withContactDetails(mergeLegalContent(raw, defaults), contact);
  }
  return raw || getDefaultContent(pageType);
}

function getDefaultContent(pageType: string) {
  const defaults: Record<string, any> = {
    about: mergeAboutContent(null),
    home: mergeHomeContent(null),
    contact: {
      ...CONTACT_DEFAULTS,
      socialMedia: {
        facebook: 'https://facebook.com/wangchuktours',
        instagram: 'https://instagram.com/wangchuktours',
      },
      formFields: {
        showName: true,
        showEmail: true,
        showPhone: true,
        showTravelDates: true,
        showGroupSize: true,
        showMessage: true,
        requiredFields: ['name', 'email', 'message'],
      },
    },
    privacy: withContactDetails(mergeLegalContent(null, PRIVACY_DEFAULTS), CONTACT_INFO_DEFAULTS),
    terms: withContactDetails(mergeLegalContent(null, TERMS_DEFAULTS), CONTACT_INFO_DEFAULTS),
    faq: {
      hero: {
        title: 'Frequently Asked Questions',
        subtitle: 'Find answers to common questions about traveling to Bhutan',
        backgroundImage:
          'https://res.cloudinary.com/hckgrdeh/image/upload/v1782911267/tigernest_paro_wdenqu.jpg',
      },
      categories: ['General', 'Safety', 'Preparation', 'Booking'],
    },
    'travel-info': {
      hero: {
        title: 'Travel Information',
        subtitle: 'Essential tips and information for your Bhutan journey',
      },
      sections: [],
    },
  };

  return defaults[pageType] || {};
}
