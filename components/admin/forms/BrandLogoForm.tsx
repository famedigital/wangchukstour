'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Image as ImageIcon, Loader2, Save, RotateCcw } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { MediaPickerModal } from '@/components/admin/MediaPickerModal';
import { BrandLogoGlow } from '@/components/BrandLogoGlow';
import {
  DEFAULT_BRAND_LOGO_SETTINGS,
  brandLogoUrl,
  normalizeBrandLogoSettings,
  type BrandLogoGlowShape,
  type BrandLogoSettings,
} from '@/lib/brand-logo';
import { cn } from '@/lib/utils';

function SliderField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  hint,
  onChange,
  formatValue,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  hint?: string;
  onChange: (n: number) => void;
  formatValue?: (n: number) => string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        <span className="tabular-nums text-sm font-medium text-muted-foreground">
          {formatValue ? formatValue(value) : value}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-primary"
      />
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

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
          description: 'Public site logo, nav position, and LED glow',
          is_public: true,
        }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSettings(normalized);
      toast.success('Logo settings saved', {
        description: 'Refresh the public site to see the updated logo.',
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

  const setShape = (shape: BrandLogoGlowShape) => {
    setSettings((s) => ({ ...s, glowShape: shape }));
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
              Choose the logo shown across the site. Leave empty to keep the default brand mark.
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
            <h2 className="text-lg font-semibold">Size &amp; position</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Drag the sliders to place the logo on the public nav. Positive vertical offset hangs
              it below the thin bar.
            </p>
          </div>

          <div className="space-y-5">
            <SliderField
              id="logo-height"
              label="Height"
              value={settings.height}
              min={24}
              max={160}
              hint="Typical: 56–80px"
              formatValue={(n) => `${n}px`}
              onChange={(height) => setSettings((s) => ({ ...s, height }))}
            />
            <SliderField
              id="logo-offset-x"
              label="Horizontal position"
              value={settings.offsetX}
              min={-120}
              max={120}
              hint="Left ← → Right"
              formatValue={(n) => `${n}px`}
              onChange={(offsetX) => setSettings((s) => ({ ...s, offsetX }))}
            />
            <SliderField
              id="logo-offset-y"
              label="Vertical position"
              value={settings.offsetY}
              min={-80}
              max={120}
              hint="Up ← → Down (overhang)"
              formatValue={(n) => `${n}px`}
              onChange={(offsetY) => setSettings((s) => ({ ...s, offsetY }))}
            />
          </div>
        </Card>

        <Card className="space-y-6 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">LED glow backdrop</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Oval or circle light behind the logo so it stays clear on any hero. Independent of
                the nav bar background.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={settings.glowEnabled}
                onCheckedChange={(glowEnabled) => setSettings((s) => ({ ...s, glowEnabled }))}
                id="logo-glow-enabled"
              />
              <Label htmlFor="logo-glow-enabled">Enabled</Label>
            </div>
          </div>

          <div className={cn('space-y-5', !settings.glowEnabled && 'pointer-events-none opacity-50')}>
            <div className="space-y-2">
              <Label>Shape</Label>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['oval', 'Oval'],
                    ['circle', 'Circle'],
                  ] as const
                ).map(([value, label]) => (
                  <Button
                    key={value}
                    type="button"
                    size="sm"
                    variant={settings.glowShape === value ? 'default' : 'outline'}
                    onClick={() => setShape(value)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="logo-glow-color">Gradient center</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="logo-glow-color"
                    type="color"
                    value={settings.glowColor.slice(0, 7)}
                    onChange={(e) => setSettings((s) => ({ ...s, glowColor: e.target.value }))}
                    className="h-10 w-14 cursor-pointer rounded border bg-transparent p-1"
                  />
                  <Input
                    value={settings.glowColor}
                    onChange={(e) => setSettings((s) => ({ ...s, glowColor: e.target.value }))}
                    className="max-w-[9rem] font-mono text-sm"
                    placeholder="#fff6e0"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Bright core behind the logo</p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="logo-glow-color-end">Gradient edge</Label>
                <div className="flex items-center gap-2">
                  <input
                    id="logo-glow-color-end"
                    type="color"
                    value={settings.glowColorEnd.slice(0, 7)}
                    onChange={(e) => setSettings((s) => ({ ...s, glowColorEnd: e.target.value }))}
                    className="h-10 w-14 cursor-pointer rounded border bg-transparent p-1"
                  />
                  <Input
                    value={settings.glowColorEnd}
                    onChange={(e) => setSettings((s) => ({ ...s, glowColorEnd: e.target.value }))}
                    className="max-w-[9rem] font-mono text-sm"
                    placeholder="#c4a35a"
                  />
                </div>
                <p className="text-xs text-muted-foreground">Outer ring that fades out</p>
              </div>
            </div>

            <div
              className="h-3 w-full rounded-full border"
              style={{
                background: `radial-gradient(ellipse at center, ${settings.glowColor} 0%, ${settings.glowColorEnd} 55%, transparent 80%)`,
              }}
              aria-hidden
            />

            <SliderField
              id="logo-glow-offset-x"
              label="Glow horizontal position"
              value={settings.glowOffsetX}
              min={-80}
              max={80}
              hint="Nudge LED left ← → right (relative to logo)"
              formatValue={(n) => `${n}px`}
              onChange={(glowOffsetX) => setSettings((s) => ({ ...s, glowOffsetX }))}
            />
            <SliderField
              id="logo-glow-offset-y"
              label="Glow vertical position"
              value={settings.glowOffsetY}
              min={-80}
              max={80}
              hint="Nudge LED up ← → down (relative to logo)"
              formatValue={(n) => `${n}px`}
              onChange={(glowOffsetY) => setSettings((s) => ({ ...s, glowOffsetY }))}
            />

            <SliderField
              id="logo-glow-gradient-spread"
              label="Gradient spread"
              value={settings.glowGradientSpread}
              min={0}
              max={100}
              hint="Tighter core ← → Softer fade"
              formatValue={(n) => `${n}%`}
              onChange={(glowGradientSpread) => setSettings((s) => ({ ...s, glowGradientSpread }))}
            />

            <SliderField
              id="logo-glow-intensity"
              label="Intensity"
              value={settings.glowIntensity}
              min={0}
              max={100}
              formatValue={(n) => `${n}%`}
              onChange={(glowIntensity) => setSettings((s) => ({ ...s, glowIntensity }))}
            />
          </div>
        </Card>

        <Card className="space-y-4 p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Live preview (nav bar)
          </p>
          <div className="relative overflow-visible rounded border">
            <div
              className="flex h-12 items-center px-4"
              style={{
                background:
                  'linear-gradient(90deg, rgba(12,18,34,0.55), rgba(12,18,34,0.25)), url(https://res.cloudinary.com/hckgrdeh/image/upload/c_fill,w_1200,h_200,q_auto,f_auto/v1782965945/punakhadzong_xkcrcu.jpg) center/cover',
              }}
            >
              <div
                className="relative z-10"
                style={{
                  transform: `translate(${settings.offsetX}px, ${settings.offsetY}px)`,
                }}
              >
                <BrandLogoGlow settings={settings}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewSrc}
                    alt=""
                    style={{ height: settings.height }}
                    className="w-auto object-contain drop-shadow-md"
                  />
                </BrandLogoGlow>
              </div>
              <div className="ml-auto flex gap-3 text-xs text-white/80">
                <span>Home</span>
                <span>Tours</span>
                <span>About</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Preview uses a dark hero strip so you can judge the LED glow the same way visitors see
            it over photos.
          </p>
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
