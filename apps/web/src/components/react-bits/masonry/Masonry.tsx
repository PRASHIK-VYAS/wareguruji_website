'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft01Icon, ArrowRight01Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
import './Masonry.css';

export type MasonryItem = {
  id: string;
  img: string;
  width?: number;
  height?: number;
  title?: string;
  description?: string;
  alt?: string;
  url?: string;
  span?: number;
};

type Props = {
  items?: MasonryItem[];
  columns?: 'auto' | number;
  columnWidth?: number;
  gap?: number;
  radius?: number;
  hoverEffect?: 'zoom' | 'lift' | 'tilt' | 'none';
  captions?: 'hover' | 'always' | 'none';
  parallax?: number;
  lightbox?: boolean;
  draggable?: boolean;
  className?: string;
  style?: CSSProperties;
};

const keyOf = (item: MasonryItem) => String(item.id);

const aspectOf = (item: MasonryItem, measured: Record<string, number>) => {
  const width = item.width ?? 0;
  const height = item.height ?? 0;
  if (width > 0 && height > 0) return height / width;
  if (measured[keyOf(item)]) return measured[keyOf(item)];
  return 1.15;
};

const gridOf = (width: number, columns: 'auto' | number, columnWidth: number, gap: number) => {
  const fixed = Number(columns);
  const count =
    columns !== 'auto' && fixed > 0
      ? Math.max(1, Math.round(fixed))
      : Math.max(1, Math.floor((width + gap) / (Math.max(40, columnWidth) + gap)));
  return { count, size: Math.max(1, (width - gap * (count - 1)) / count) };
};

const place = (
  heights: number[],
  item: MasonryItem,
  grid: { count: number; size: number },
  gap: number,
  measured: Record<string, number>,
  commit: boolean,
) => {
  const { count, size } = grid;
  const span = Math.min(count, Math.max(1, Math.round(item.span || 1)));
  let column = 0;
  let top = Infinity;
  for (let start = 0; start <= count - span; start++) {
    let y = 0;
    for (let k = start; k < start + span; k++) y = Math.max(y, heights[k]);
    if (y < top - 0.5) {
      top = y;
      column = start;
    }
  }
  const w = size * span + gap * (span - 1);
  const h = Math.max(1, w * aspectOf(item, measured));
  if (commit) for (let k = column; k < column + span; k++) heights[k] = top + h + gap;
  return { x: Math.round(column * (size + gap)), y: Math.round(top), w, h };
};

const layoutOf = (
  list: MasonryItem[],
  width: number,
  columns: 'auto' | number,
  columnWidth: number,
  gap: number,
  measured: Record<string, number>,
) => {
  const grid = gridOf(width, columns, columnWidth, gap);
  const heights = new Array(grid.count).fill(0);
  const tiles = list.map((item) => ({ item, id: keyOf(item), ...place(heights, item, grid, gap, measured, true) }));
  return { tiles, height: Math.max(0, Math.max(...heights, 0) - gap) };
};

export default function Masonry({
  items = [],
  columns = 'auto',
  columnWidth = 240,
  gap = 12,
  radius = 14,
  hoverEffect = 'zoom',
  captions = 'hover',
  lightbox = true,
  draggable = false,
  className = '',
  style,
}: Props) {
  void draggable;
  const rootRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [measured, setMeasured] = useState<Record<string, number>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(root);
    setWidth(Math.round(root.getBoundingClientRect().width));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    items.forEach((item) => {
      if ((item.width ?? 0) > 0 && (item.height ?? 0) > 0) return;
      if (measured[keyOf(item)]) return;
      const image = new Image();
      image.onload = () => {
        if (!image.naturalWidth) return;
        setMeasured((current) => ({ ...current, [keyOf(item)]: image.naturalHeight / image.naturalWidth }));
      };
      image.src = item.img;
    });
  }, [items, measured]);

  const layout = useMemo(
    () => (width ? layoutOf(items, width, columns, columnWidth, Math.max(0, gap), measured) : null),
    [items, width, columns, columnWidth, gap, measured],
  );

  const openIndex = openId ? items.findIndex((item) => keyOf(item) === openId) : -1;
  const openItem = openIndex >= 0 ? items[openIndex] : null;

  useEffect(() => {
    if (!openId) return undefined;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenId(null);
      else if (event.key === 'ArrowRight') {
        const next = items[(openIndex + 1) % items.length];
        if (next) setOpenId(keyOf(next));
      } else if (event.key === 'ArrowLeft') {
        const next = items[(openIndex - 1 + items.length) % items.length];
        if (next) setOpenId(keyOf(next));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [openId, openIndex, items]);

  return (
    <div
      ref={rootRef}
      className={['masonry', className].filter(Boolean).join(' ')}
      style={{ ['--masonry-radius' as string]: `${Math.max(0, radius)}px`, height: layout?.height ?? undefined, ...style }}
      data-hover={hoverEffect}
      role="list"
    >
      {(layout?.tiles ?? []).map((tile) => {
        const { item } = tile;
        const id = tile.id;
        return (
          <div
            key={id}
            className="masonry__item"
            style={{ width: tile.w, height: tile.h, transform: `translate3d(${tile.x}px, ${tile.y}px, 0)` }}
            data-id={id}
            role="listitem"
          >
            <button
              type="button"
              className="masonry__card"
              data-card=""
              aria-label={item.title || item.alt || 'Gallery image'}
              onClick={() => {
                if (lightbox) setOpenId(id);
              }}
            >
              <span className="masonry__media" data-media="">
                <span className="masonry__parallax" data-parallax="">
                  <img
                    className="masonry__image"
                    src={item.img}
                    alt={item.alt ?? item.title ?? ''}
                    draggable={false}
                    decoding="async"
                    data-loaded={loaded[id] ? '' : undefined}
                    onLoad={() => setLoaded((c) => ({ ...c, [id]: true }))}
                    onError={() => setLoaded((c) => ({ ...c, [id]: true }))}
                  />
                </span>
                {captions !== 'none' && (item.title || item.description) ? (
                  <span className="masonry__caption" data-mode={captions}>
                    {item.title ? <span className="masonry__title">{item.title}</span> : null}
                    {item.description ? <span className="masonry__text">{item.description}</span> : null}
                  </span>
                ) : null}
              </span>
            </button>
          </div>
        );
      })}

      {openItem &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="masonry-lightbox" role="dialog" aria-modal="true" aria-label={openItem.title || 'Image'}>
            <div className="masonry-lightbox__backdrop" onClick={() => setOpenId(null)} />
            <img
              className="masonry-lightbox__image"
              src={openItem.img}
              alt={openItem.alt ?? openItem.title ?? ''}
              draggable={false}
              style={{
                width: 'min(90vw, 920px)',
                height: 'auto',
                maxHeight: '80vh',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                objectFit: 'contain',
                borderRadius: 12,
              }}
              onClick={() => setOpenId(null)}
            />
            {(openItem.title || openItem.description) && (
              <div className="masonry-lightbox__caption" style={{ top: 'auto', bottom: 28 }}>
                {openItem.title ? <span>{openItem.title}</span> : null}
                {openItem.description ? <span className="masonry-lightbox__muted">{openItem.description}</span> : null}
              </div>
            )}
            <button type="button" className="masonry-lightbox__button masonry-lightbox__close" aria-label="Close" onClick={() => setOpenId(null)}>
              <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={2} />
            </button>
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  className="masonry-lightbox__button masonry-lightbox__prev"
                  aria-label="Previous"
                  onClick={() => {
                    const next = items[(openIndex - 1 + items.length) % items.length];
                    setOpenId(keyOf(next));
                  }}
                >
                  <HugeiconsIcon icon={ArrowLeft01Icon} size={20} strokeWidth={2} />
                </button>
                <button
                  type="button"
                  className="masonry-lightbox__button masonry-lightbox__next"
                  aria-label="Next"
                  onClick={() => {
                    const next = items[(openIndex + 1) % items.length];
                    setOpenId(keyOf(next));
                  }}
                >
                  <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={2} />
                </button>
              </>
            ) : null}
          </div>,
          document.body,
        )}
    </div>
  );
}
