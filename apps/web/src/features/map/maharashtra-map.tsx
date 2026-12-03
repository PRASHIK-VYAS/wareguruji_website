'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import Image from 'next/image';
import { Link } from '@/lib/i18n/routing';
import { cn } from '@/lib/utils';

type School = {
  slug: string;
  name: string;
  currentLevel: number;
  district?: { id?: string; name: string };
};

const MAP_SRC = '/images/map/zp-schools-maharashtra.jpg';
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

const FEATURED = [
  {
    slug: 'wablewadi',
    name: 'ZP School Wablewadi',
    place: 'Wablewadi, Shirur Taluka, Pune District',
    note: 'Known for innovative learning',
  },
  {
    slug: 'jalindarnagar',
    name: 'ZP School Jalindarnagar',
    place: 'Jalindarnagar (Kanersar), Khed Taluka, Pune District',
    note: 'Global acclaim for transformation',
  },
] as const;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function MapImageViewer() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const [dragging, setDragging] = useState(false);

  const zoomAt = useCallback((nextZoom: number, clientX?: number, clientY?: number) => {
    const el = viewportRef.current;
    const z = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
    setZoom((prev) => {
      if (!el || clientX == null || clientY == null) {
        if (z <= 1) setOffset({ x: 0, y: 0 });
        return z;
      }
      const rect = el.getBoundingClientRect();
      const cx = clientX - rect.left - rect.width / 2;
      const cy = clientY - rect.top - rect.height / 2;
      setOffset((o) => {
        const scale = z / prev;
        const nx = cx - (cx - o.x) * scale;
        const ny = cy - (cy - o.y) * scale;
        if (z <= 1) return { x: 0, y: 0 };
        return { x: nx, y: ny };
      });
      return z;
    });
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
      setZoom((prev) => {
        const z = clamp(prev + delta, MIN_ZOOM, MAX_ZOOM);
        const rect = el.getBoundingClientRect();
        const cx = e.clientX - rect.left - rect.width / 2;
        const cy = e.clientY - rect.top - rect.height / 2;
        setOffset((o) => {
          if (z <= 1) return { x: 0, y: 0 };
          const scale = z / prev;
          return { x: cx - (cx - o.x) * scale, y: cy - (cy - o.y) * scale };
        });
        return z;
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    setOffset({
      x: drag.originX + (e.clientX - drag.startX),
      y: drag.originY + (e.clientY - drag.startY),
    });
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === e.pointerId) {
      dragRef.current = null;
      setDragging(false);
    }
  };

  const reset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-cream-50 shadow-sm">
      <div className="absolute left-3 top-3 z-10 flex gap-1.5">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => zoomAt(zoom + ZOOM_STEP)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-lg font-semibold text-ink-900 shadow hover:bg-cream-50"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => zoomAt(zoom - ZOOM_STEP)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-lg font-semibold text-ink-900 shadow hover:bg-cream-50"
        >
          −
        </button>
        <button
          type="button"
          aria-label="Reset map"
          onClick={reset}
          className="rounded-lg border border-border bg-white px-3 text-xs font-semibold text-ink-800 shadow hover:bg-cream-50"
        >
          Reset
        </button>
      </div>

      <div
        ref={viewportRef}
        className={cn(
          'relative h-[440px] w-full touch-none select-none overflow-hidden md:h-[520px]',
          dragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="img"
        aria-label="Location map of selected Zilla Parishad schools in Maharashtra. Scroll to zoom, drag to pan."
      >
        <div
          className="absolute inset-0 flex items-center justify-center will-change-transform"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
            transformOrigin: 'center center',
          }}
        >
          <Image
            src={MAP_SRC}
            alt="Location map: selected Zilla Parishad schools in Maharashtra — Wablewadi and Jalindarnagar"
            width={1600}
            height={1200}
            className="pointer-events-none h-full w-full object-contain"
            draggable={false}
            priority={false}
          />
        </div>
      </div>
    </div>
  );
}

export function MaharashtraMap({ schools }: { schools?: School[] }) {
  const api = schools || [];

  const list = FEATURED.map((f) => {
    const match = api.find(
      (s) =>
        s.slug.includes(f.slug) ||
        s.name.toLowerCase().includes(f.slug) ||
        s.name.toLowerCase().includes(f.name.toLowerCase().replace('zp school ', '')),
    );
    return {
      ...f,
      href: match ? `/schools/${match.slug}` : `/schools`,
      level: match?.currentLevel,
    };
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <MapImageViewer />

      <div className="flex max-h-[440px] flex-col rounded-xl border border-border bg-white shadow-card md:max-h-[520px]">
        <div className="border-b border-border px-4 py-3">
          <p className="font-heading text-lg text-ink-900">Mission schools</p>
          <p className="text-xs text-ink-600">{list.length} schools on the map</p>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {list.map((s) => (
            <Link
              key={s.slug}
              href={s.href}
              className="block rounded-xl border border-border px-4 py-3 transition hover:border-green-700/40 hover:bg-green-50"
            >
              <p className="font-semibold text-ink-900">{s.name}</p>
              <p className="mt-1 text-sm text-ink-600">{s.place}</p>
              <p className="mt-1 text-xs text-ink-500">
                {s.note}
                {typeof s.level === 'number' ? ` · Level ${s.level}` : ''}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
