'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { BrandLogoForm } from '@/components/admin/forms/BrandLogoForm';

export default function LogoSettingsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Logo &amp; standout</h1>
          <p className="mt-1 text-gray-500">
            Update the logo, place it on the nav, and tune the backdrop plate so it stands out over
            the hero
          </p>
        </div>
        <BrandLogoForm />
      </div>
    </AdminLayout>
  );
}
