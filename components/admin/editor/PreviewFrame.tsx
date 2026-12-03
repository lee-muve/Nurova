'use client';

import { forwardRef, useEffect, useRef, useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import { cn } from '@/lib/utils';

/** The screen sizes the preview can show, at their real widths. */
export const DEVICES = {
  desktop: { label: 'Desktop', width: 1440, icon: Monitor },
  tablet: { label: 'Tablet', width: 820, icon: Tablet },
  phone: { label: 'Phone', width: 390, icon: Smartphone },
} as const;

export type Device = keyof typeof DEVICES;

/** Desktop / Tablet / Phone buttons. */
export function DeviceSwitch({ device, onChange, className }: { device: Device; onChange: (d: Device) => void; className?: string }) {
  return (
    <div role="group" aria-label="Preview size" className={cn('inline-flex rounded-full border border-neutral-200 bg-white p-0.5', className)}>
      {(Object.keys(DEVICES) as Device[]).map((key) => {
        const { label, icon: Icon } = DEVICES[key];
        return (
          <button
            key={key}
            type="button"
            title={`${label} preview`}
            aria-pressed={device === key}
            onClick={() => onChange(key)}
            className={cn(
              'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition',
              device === key ? 'bg-brand-ink text-white' : 'text-neutral-600 hover:bg-neutral-100'
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Shows a page in an iframe at the chosen device's real width, scaled down to
 * fit the space, so the layout is exactly what visitors on that device see.
 */
export const PreviewFrame = forwardRef<HTMLIFrameElement, { src: string; device: Device; title: string; className?: string; onLoad?: () => void }>(function PreviewFrame(
  { src, device, title, className, onLoad },
  ref
) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const width = DEVICES[device].width;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = size.width ? Math.min(1, size.width / width) : 1;

  return (
    <div ref={box} className={cn('relative overflow-hidden', className)}>
      {size.width > 0 && (
        <div className="absolute top-0 left-1/2 origin-top -translate-x-1/2" style={{ width: width * scale, height: size.height }}>
          <iframe
            ref={ref}
            src={src}
            title={title}
            onLoad={onLoad}
            className="origin-top-left border-0 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_8px_30px_rgba(0,0,0,0.08)]"
            style={{ width, height: size.height / scale, transform: `scale(${scale})` }}
          />
        </div>
      )}
    </div>
  );
});
