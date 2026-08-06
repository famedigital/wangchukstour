'use client';

import { AdminLayout } from '@/components/admin/AdminLayout';
import { MobileNavForm } from '@/components/admin/forms/MobileNavForm';

export default function MobileNavSettingsPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Mobile menu</h1>
          <p className="mt-1 text-gray-500">
            Toggle between the app-style footer menu and a top bar with burger + logo
          </p>
        </div>
        <MobileNavForm />
      </div>
    </AdminLayout>
  );
}
