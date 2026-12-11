"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";

interface LightboxProps {
  images: string[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  alt?: string;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const WHEEL_STEP = 0.2;
const BUTTON_STEP = 1.4;
const DOUBLE_TAP_SCALE = 2.5;
const SWIPE_THRESHOLD = 60;

export default function Lightbox({ images, index, onClose, onIndexChange, alt = "" }: LightboxProps) {
  const t = useTranslations("a11y");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const count = images.length;

  const [scale, setScale] = useState(1);
  const [tx, setTx] = useState(0);
  const [ty, setTy] = useState(0);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const gesture = useRef({
    moved: false,
    startX: 0,
    startY: 0,
    startTx: 0,
    startTy: 0,
    pinchDist: 1,
    pinchScale: 1,
    pinchMidX: 0,
    pinchMidY: 0,
    pinchTx: 0,
    pinchTy: 0,
    lastTap: 0,
  });

  // Mirror of the transform so native/pointer handlers always read fresh values.
  const stateRef = useRef({ scale: 1, tx: 0, ty: 0 });
  useEffect(() => {
    stateRef.current = { scale, tx, ty };
  }, [scale, tx, ty]);

  const reset = useCallback(() => {
    setScale(1);
    setTx(0);
    setTy(0);
  }, []);

  const go = useCallback(
    (next: number) => {
      // Each new image starts un-zoomed.
      reset();
      onIndexChange(((next % count) + count) % count);
    },
    [count, onIndexChange, reset]
  );

  const clamp = useCallback((nextScale: number, x: number, y: number) => {
    const el = viewportRef.current;
    if (!el) return { x, y };
    const rect = el.getBoundingClientRect();
    const maxX = (rect.width * (nextScale - 1)) / 2;
    const maxY = (rect.height * (nextScale - 1)) / 2;
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  }, []);

  // Zoom while keeping the point under (clientX, clientY) fixed on screen.
  const zoomAt = useCallback(
    (clientX: number, clientY: number, nextScale: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const { scale: s, tx: cx, ty: cy } = stateRef.current;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const px = (clientX - centerX - cx) / s;
      const py = (clientY - centerY - cy) / s;
      const ns = Math.min(MAX_SCALE, Math.max(MIN_SCALE, nextScale));
      const clamped = clamp(ns, cx + px * (s - ns), cy + py * (s - ns));
      setScale(ns);
      setTx(clamped.x);
      setTy(clamped.y);
    },
    [clamp]
  );

  const zoomBy = useCallback(
    (factor: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, stateRef.current.scale * factor);
    },
    [zoomAt]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && count > 1) go(index - 1);
      else if (e.key === "ArrowRight" && count > 1) go(index + 1);
      else if (e.key === "+" || e.key === "=") zoomBy(BUTTON_STEP);
      else if (e.key === "-" || e.key === "_") zoomBy(1 / BUTTON_STEP);
      else if (e.key === "0") reset();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, index, onClose, zoomBy, reset, count]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // Wheel zoom — attached natively so preventDefault works (React wheel is passive).
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1 + WHEEL_STEP : 1 / (1 + WHEEL_STEP);
      zoomAt(e.clientX, e.clientY, stateRef.current.scale * factor);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const g = gesture.current;
    if (pointers.current.size === 1) {
      g.moved = false;
      g.startX = e.clientX;
      g.startY = e.clientY;
      g.startTx = stateRef.current.tx;
      g.startTy = stateRef.current.ty;
    } else if (pointers.current.size === 2) {
      const pts = [...pointers.current.values()];
      g.moved = true;
      g.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      g.pinchMidX = (pts[0].x + pts[1].x) / 2;
      g.pinchMidY = (pts[0].y + pts[1].y) / 2;
      g.pinchScale = stateRef.current.scale;
      g.pinchTx = stateRef.current.tx;
      g.pinchTy = stateRef.current.ty;
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;

    if (pointers.current.size >= 2) {
      const pts = [...pointers.current.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const ns = Math.min(MAX_SCALE, Math.max(MIN_SCALE, g.pinchScale * (dist / g.pinchDist)));
      const clamped = clamp(ns, g.pinchTx + (midX - g.pinchMidX), g.pinchTy + (midY - g.pinchMidY));
      setScale(ns);
      setTx(clamped.x);
      setTy(clamped.y);
      return;
    }

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) g.moved = true;

    if (stateRef.current.scale > 1) {
      const clamped = clamp(stateRef.current.scale, g.startTx + dx, g.startTy + dy);
      setTx(clamped.x);
      setTy(clamped.y);
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const had = pointers.current.delete(e.pointerId);
    if (!had) return;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const g = gesture.current;

    if (pointers.current.size === 1) {
      // Dropped from a pinch to a single finger: re-anchor the drag baseline.
      const p = [...pointers.current.values()][0];
      g.moved = true;
      g.startX = p.x;
      g.startY = p.y;
      g.startTx = stateRef.current.tx;
      g.startTy = stateRef.current.ty;
      return;
    }
    if (pointers.current.size > 1) return;

    // Below here: last finger lifted.
    if (stateRef.current.scale === 1 && g.moved && count > 1) {
      const dx = e.clientX - g.startX;
      if (Math.abs(dx) > SWIPE_THRESHOLD) {
        // In RTL the visual "next" is a right-to-left drag.
        const forward = isRtl ? dx > 0 : dx < 0;
        go(forward ? index + 1 : index - 1);
        return;
      }
    }

    if (!g.moved) {
      const now = Date.now();
      if (now - g.lastTap < 300) {
        g.lastTap = 0;
        if (stateRef.current.scale > 1) reset();
        else zoomAt(e.clientX, e.clientY, DOUBLE_TAP_SCALE);
      } else {
        g.lastTap = now;
      }
    }
  };

  const onPointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
  };

  const ctrlClass =
    "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white ring-1 ring-white/20 transition-colors hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-[#569cd6]";

  const barBtnClass =
    "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#569cd6]";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-black/90 p-2 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {count > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(index - 1);
          }}
          aria-label={t("previous")}
          className={`absolute start-2 top-1/2 z-20 -translate-y-1/2 sm:start-4 ${ctrlClass}`}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      )}

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label={t("close")}
        className={`absolute end-2 top-2 z-20 sm:end-4 sm:top-4 ${ctrlClass}`}
      >
        <X size={22} aria-hidden="true" />
      </button>

      {count > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(index + 1);
          }}
          aria-label={t("next")}
          className={`absolute end-2 top-1/2 z-20 -translate-y-1/2 sm:end-4 ${ctrlClass}`}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      )}

      <div
        ref={viewportRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="relative h-full w-full touch-none select-none"
          style={{
            transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
            transformOrigin: "center center",
            cursor: scale > 1 ? "grab" : "zoom-in",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          <Image
            src={images[index]}
            alt={alt}
            fill
            sizes="100vw"
            className="pointer-events-none object-contain"
            draggable={false}
            priority
          />
        </div>
      </div>

      <div
        className="absolute left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-black/60 p-1 ring-1 ring-white/20 backdrop-blur"
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={() => zoomBy(1 / BUTTON_STEP)} aria-label={t("zoomOut")} className={barBtnClass}>
          <ZoomOut size={18} aria-hidden="true" />
        </button>
        <span className="min-w-[3.5ch] text-center text-xs tabular-nums text-white">
          {Math.round(scale * 100)}%
        </span>
        <button type="button" onClick={() => zoomBy(BUTTON_STEP)} aria-label={t("zoomIn")} className={barBtnClass}>
          <ZoomIn size={18} aria-hidden="true" />
        </button>
        {scale > 1 && (
          <button type="button" onClick={reset} aria-label={t("resetZoom")} className={barBtnClass}>
            <RotateCcw size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>,
    document.body
  );
}
