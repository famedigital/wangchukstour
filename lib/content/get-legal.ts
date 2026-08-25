import { createClient } from '@/utils/supabase/server'
import { getContactPageContent } from '@/lib/content/get-contact'
import {
  mergeLegalContent,
  PRIVACY_DEFAULTS,
  TERMS_DEFAULTS,
  withContactDetails,
  type LegalPageContent,
} from '@/lib/content/legal'

async function getLegalPageContent(
  pageType: 'privacy' | 'terms',
  defaults: LegalPageContent
): Promise<LegalPageContent> {
  try {
    const supabase = await createClient()

    let { data, error } = await supabase
      .from('content_pages')
      .select('content, is_active')
      .eq('page_type', pageType)
      .eq('is_active', true)
      .maybeSingle()

    let merged: LegalPageContent
    if (error || !data?.content) {
      const fallback = await supabase
        .from('content_pages')
        .select('content')
        .eq('page_type', pageType)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle()

      merged = mergeLegalContent(fallback.data?.content ?? null, defaults)
    } else {
      merged = mergeLegalContent(data.content, defaults)
    }

    const contact = await getContactPageContent()
    return withContactDetails(merged, contact.contactInfo)
  } catch (err) {
    console.error(`[getLegalPageContent:${pageType}]`, err)
    try {
      const contact = await getContactPageContent()
      return withContactDetails(mergeLegalContent(null, defaults), contact.contactInfo)
    } catch {
      return mergeLegalContent(null, defaults)
    }
  }
}

export async function getPrivacyPageContent(): Promise<LegalPageContent> {
  return getLegalPageContent('privacy', PRIVACY_DEFAULTS)
}

export async function getTermsPageContent(): Promise<LegalPageContent> {
  return getLegalPageContent('terms', TERMS_DEFAULTS)
}
