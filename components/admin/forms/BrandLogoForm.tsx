'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Image as ImageIcon, Loader2, Save, RotateCcw } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MediaPickerModal } from '@/components/admin/MediaPickerModal';
import {
  DEFAULT_BRAND_LOGO_SETTINGS,
  brandLogoUrl,
  normalizeBrandLogoSettings,
  type BrandLogoSettings,
} from '@/lib/brand-logo';

export function BrandLogoForm() {
  const [settings, setSettings] = useState<BrandLogoSettings>({
    ...DEFAULT_BRAND_LOGO_SETTINGS,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);

  useEffect(() => {
    let cancelled = false;
    ;(async () => {
      try {
        const res = await fetch('/api/admin/settings?category=brand');
        const data = await res.json();
        if (cancelled) return;
        if (data.settings?.brand_logo) {
          setSettings(normalizeBrandLogoSettings(data.settings.brand_logo));
        } else {
          // Also try without category filter in case row has a different category
          const all = await fetch('/api/admin/settings');
          const allData = await all.json();
          if (!cancelled && allData.settings?.brand_logo) {
            setSettings(normalizeBrandLogoSettings(allData.settings.brand_logo));
          }
        }
      } catch (err) {
        console.error('Failed to load logo settings', err);
        toast.error('Failed to load logo settings');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const previewSrc = settings.url?.trim()
    ? settings.url
    : brandLogoUrl(settings.height, 2);

  const handleSave = async () => {
    setSaving(true);
    try {
      const normalized = normalizeBrandLogoSettings(settings);
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: 'brand_logo',
          value: normalized,
          category: 'brand',
          description: 'Public site logo image and nav bar position offsets',
          is_public: true,
        }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSettings(normalized);
      toast.success('Logo settings saved', {
        description: 'Refresh the public site to see the updated logo position.',
      });
    } catch (err) {
      console.error(err);
      toast.error('Failed to save logo settings');
    } finally {
      setSaving(false);
    }
  };

  const resetDefaults = () => {
    setSettings({ ...DEFAULT_BRAND_LOGO_SETTINGS });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-muted-foreground">
        <Loader2 className="mr-2 size-5 animate-spin" />
        Loading logo settings…
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <Card className="space-y-6 p-6">
          <div>
            <h2 className="text-lg font-semibold">Logo image</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose the logo shown in the public navigation, footer, and admin header.
              Leave empty to keep the default brand mark.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-28 w-44 shrink-0 items-center justify-center rounded-md border border-dashed bg-muted/40 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewSrc}
                alt="Logo preview"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" onClick={() => setShowMediaPicker(true)}>
                  <ImageIcon className="size-4" />
                  Choose from media
                </Button>
                {settings.url ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setSettings((s) => ({ ...s, url: '', publicId: '' }))}
                  >
                    Use default logo
                  </Button>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="logo-url">Or paste image URL</Label>
                <Input
                  id="logo-url"
                  value={settings.url}
                  placeholder="https://res.cloudinary.com/…"
                  onChange={(e) => setSettings((s) => ({ ...s, url: e.target.value }))}
                />
              </div>
            </div>
          </div>
        </Card>

        <Card className="space-y-6 p-6">
          <div>
            <h2 className="text-lg font-semibold">Nav bar size &amp; position</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Control how large the logo appears on the public nav and how far it sits from its
              natural spot. Positive vertical offset hangs the logo below the thin nav bar.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="logo-height">Height (px)</Label>
              <Input
                id="logo-height"
                type="number"
                min={24}
                max={200}
                value={settings.height}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, height: Number(e.target.value) || 0 }))
                }
              />
              <p className="text-xs text-muted-foreground">Typical: 56–80</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="logo-offset-x">Horizontal offset (px)</Label>
              <Input
                id="logo-offset-x"
                type="number"
                min={-200}
                max={200}
                value={settings.offsetX}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, offsetX: Number(e.target.value) || 0 }))
                }
              />
              <p className="text-xs text-muted-foreground">− left · + right</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="logo-offset-y">Vertical offset (px)</Label>
              <Input
                id="logo-offset-y"
                type="number"
                min={-200}
                max={200}
                value={settings.offsetY}
                onChange={(e) =>
                  setSettings((s) => ({ ...s, offsetY: Number(e.target.value) || 0 }))
                }
              />
              <p className="text-xs text-muted-foreground">− up · + down (overhang)</p>
            </div>
          </div>

          <div className="rounded-md border bg-muted/30 p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Live preview (nav bar)
            </p>
            <div className="relative h-12 overflow-visible rounded border bg-background/90 shadow-sm">
              <div className="flex h-12 items-center px-4">
                <div
                  className="relative z-10 flex items-end"
                  style={{
                    transform: `translate(${settings.offsetX}px, ${settings.offsetY}px)`,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewSrc}
                    alt=""
                    style={{ height: settings.height }}
                    className="w-auto object-contain drop-shadow-md"
                  />
                </div>
                <div className="ml-auto flex gap-3 text-xs text-muted-foreground">
                  <span>Home</span>
                  <span>Tours</span>
                  <span>About</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save logo settings
          </Button>
          <Button type="button" variant="outline" onClick={resetDefaults} disabled={saving}>
            <RotateCcw className="size-4" />
            Reset to defaults
          </Button>
        </div>
      </div>

      <MediaPickerModal
        isOpen={showMediaPicker}
        onClose={() => setShowMediaPicker(false)}
        onSelect={(media) => {
          const item = Array.isArray(media) ? media[0] : media;
          if (!item) return;
          setSettings((s) => ({
            ...s,
            url: item.secure_url || item.url,
            publicId: item.public_id || '',
          }));
          setShowMediaPicker(false);
        }}
        allowedTypes={['image']}
      />
    </>
  );
}
