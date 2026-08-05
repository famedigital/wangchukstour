'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { BrandLogoForm } from '@/components/admin/forms/BrandLogoForm';

export default function LogoSettingsPage() {
  return (
    <AdminLayout lockScroll>
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden">
        <div className="shrink-0">
          <h1 className="text-2xl font-bold">Logo &amp; standout</h1>
          <p className="mt-1 text-sm text-gray-500">
            Preview stays fixed on the right — scroll settings on the left
          </p>
        </div>
        <BrandLogoForm />
      </div>
    </AdminLayout>
  );
}
