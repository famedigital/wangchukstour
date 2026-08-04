'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { LegalPageForm } from '@/components/admin/forms/LegalPageForm';
import { PRIVACY_DEFAULTS } from '@/lib/content/legal';

export default function PrivacySettingsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Privacy Policy</h1>
          <p className="mt-1 text-gray-500">
            Edit the public Privacy Policy page — no coding needed
          </p>
        </div>
        <LegalPageForm
          pageType="privacy"
          defaults={PRIVACY_DEFAULTS}
          heading="Privacy Policy"
          description="Sections appear on /privacy in the order below."
        />
      </div>
    </AdminLayout>
  );
}
