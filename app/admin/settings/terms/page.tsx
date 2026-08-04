'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { LegalPageForm } from '@/components/admin/forms/LegalPageForm';
import { TERMS_DEFAULTS } from '@/lib/content/legal';

export default function TermsSettingsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Terms & Conditions</h1>
          <p className="mt-1 text-gray-500">
            Edit the public Terms & Conditions page — no coding needed
          </p>
        </div>
        <LegalPageForm
          pageType="terms"
          defaults={TERMS_DEFAULTS}
          heading="Terms & Conditions"
          description="Sections appear on /terms in the order below."
        />
      </div>
    </AdminLayout>
  );
}
