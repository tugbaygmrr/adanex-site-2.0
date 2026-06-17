"use client";

import type { RefObject } from "react";
import { useCallback, useEffect, useRef } from "react";

/** Hedef etrafında önceden yüklenecek kare yarıçapı (hızlı kaydırma tamponu). */
const FRAME_LOAD_RADIUS = 22;
/** Bu uzaklıktaki kareler bellekten atılır. */
const FRAME_EVICT_DISTANCE = 56;
/** Yüklü kare yokken en yakın yüklü kareyi ararken taranacak menzil. */
const NEAREST_SCAN = 30;
/**
 * İlerleme yumuşatma (lerp) katsayısı — 0..1. Düşük = daha akıcı/yumuşak,
 * yüksek = scroll'a daha sıkı bağlı. GSAP `scrub` hissini verir.
 */
const SMOOTHING = 0.16;

function frameSrc(basePath: string, i: number) {
  const num = String(i + 1).padStart(4, "0");
  return `${basePath}/frame-${num}.jpg`;
}

/**
 * Sticky hero + uzun iz: kaydırma tamamlanana kadar pinli hero; ilerleme 0→1.
 * `track.offsetHeight - innerHeight` kadar kaydırma = tam animasyon.
 */
export function scrollProgressForStickyTrack(track: HTMLElement): number {
  const rect = track.getBoundingClientRect();
  const viewH = window.innerHeight;
  const scrolled = -rect.top;
  const scrollRange = Math.max(track.offsetHeight - viewH, 1);
  return Math.min(1, Math.max(0, scrolled / scrollRange));
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number,
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;
  const ir = iw / ih;
  const cr = cw / ch;
  let dw: number;
  let dh: number;
  let ox: number;
  let oy: number;
  if (ir > cr) {
    dh = ch;
    dw = dh * ir;
    ox = (cw - dw) / 2;
    oy = 0;
  } else {
    dw = cw;
    dh = dw / ir;
    ox = 0;
    oy = (ch - dh) / 2;
  }
  ctx.drawImage(img, ox, oy, dw, dh);
}

/**
 * JPEG kare dizisi + canvas. Akıcı kaydırma için:
 *  - kareler çizimden ÖNCE `decode()` ile çözülür (çizim anında ana iş parçacığı bloke olmaz),
 *  - ilerleme rAF döngüsünde lerp ile yumuşatılır (scrollbar/tekerlek zıplamaları yumuşar),
 *  - hedef kare yüklü değilse en yakın yüklü kare çizilir (asla boş/donuk kalmaz).
 */
export function HeroScrollCanvasBackdrop({
  trackRef,
  basePath,
  frameCount,
  prefersReducedMotion,
}: {
  trackRef?: RefObject<HTMLElement | null>;
  basePath: string;
  frameCount: number;
  prefersReducedMotion: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  /** Yüklenmiş VE decode edilmiş — çizime hazır kareler. */
  const readyRef = useRef<Set<number>>(new Set());
  /** En son çizilen (yumuşatılmış) ilerleme. */
  const progressRef = useRef(0);
  const canvasBufRef = useRef({ cssW: 0, cssH: 0, dpr: 0 });
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  /** `idx`'e en yakın hazır karenin indeksini bulur (yoksa -1). */
  const nearestReady = useCallback((idx: number, maxIdx: number) => {
    const ready = readyRef.current;
    if (ready.has(idx)) return idx;
    for (let d = 1; d <= NEAREST_SCAN; d++) {
      if (idx - d >= 0 && ready.has(idx - d)) return idx - d;
      if (idx + d <= maxIdx && ready.has(idx + d)) return idx + d;
    }
    return -1;
  }, []);

  const paint = useCallback(
    (progress: number) => {
      progressRef.current = progress;
      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      if (!canvas || !wrap) return;

      const maxIdx = Math.max(0, frameCount - 1);
      const floatIdx = progress * maxIdx;
      const lo = Math.floor(floatIdx);
      const hi = Math.min(maxIdx, Math.ceil(floatIdx));
      const blend = hi <= lo ? 0 : floatIdx - lo;

      // canvas buffer boyutu
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (w < 2 || h < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const buf = canvasBufRef.current;
      if (buf.cssW !== w || buf.cssH !== h || buf.dpr !== dpr) {
        buf.cssW = w;
        buf.cssH = h;
        buf.dpr = dpr;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctxRef.current =
          canvas.getContext("2d", { alpha: true, desynchronized: true }) ??
          canvas.getContext("2d");
      }
      const ctx = ctxRef.current;
      if (!ctx) return;

      const ready = readyRef.current;
      const cache = cacheRef.current;

      // taban kare hazır değilse en yakın hazır kareyi göster (boşluk olmasın)
      let baseIdx = lo;
      let canBlend = blend > 0.004 && ready.has(hi);
      if (!ready.has(lo)) {
        const n = nearestReady(lo, maxIdx);
        if (n < 0) return; // hiç hazır kare yok → bir önceki çizim ekranda kalsın
        baseIdx = n;
        canBlend = false;
      }
      const imgBase = cache.get(baseIdx);
      if (!imgBase) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#0a0c0e";
      ctx.fillRect(0, 0, w, h);
      drawCover(ctx, imgBase, w, h);
      if (canBlend) {
        const imgHi = cache.get(hi);
        if (imgHi) {
          ctx.globalAlpha = blend;
          drawCover(ctx, imgHi, w, h);
          ctx.globalAlpha = 1;
        }
      }
    },
    [frameCount, nearestReady],
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const track = trackRef?.current;
    if (!track) return;

    const cache = cacheRef.current;
    const ready = readyRef.current;
    const maxIdx = frameCount - 1;

    let targetProgress = scrollProgressForStickyTrack(track);
    let dispProgress = targetProgress;
    progressRef.current = dispProgress;
    let loopRaf = 0;
    let running = false;

    function loadFrame(i: number) {
      if (cache.has(i)) return;
      const img = new window.Image();
      img.decoding = "async";
      cache.set(i, img);
      img.src = frameSrc(basePath, i);
      const markReady = () => {
        ready.add(i);
        // boşta bekliyorsak tek karelik repaint
        if (!running) paint(dispProgress);
      };
      // decode() çizim anındaki senkron decode kasmasını önler
      img
        .decode()
        .then(markReady)
        .catch(() => {
          // decode desteklenmiyorsa / iptal olduysa load'a güven
          if (img.complete && img.naturalWidth > 0) markReady();
          else img.addEventListener("load", markReady, { once: true });
        });
    }

    function syncFrameWindow(centerIndex: number) {
      const lo = Math.max(0, centerIndex - FRAME_LOAD_RADIUS);
      const hi = Math.min(maxIdx, centerIndex + FRAME_LOAD_RADIUS);
      for (let i = lo; i <= hi; i++) loadFrame(i);
      for (const key of [...cache.keys()]) {
        if (Math.abs(key - centerIndex) > FRAME_EVICT_DISTANCE) {
          cache.delete(key);
          ready.delete(key);
        }
      }
    }

    function renderLoop() {
      const diff = targetProgress - dispProgress;
      if (Math.abs(diff) < 0.0004) {
        dispProgress = targetProgress;
        paint(dispProgress);
        running = false;
        loopRaf = 0;
        return;
      }
      dispProgress += diff * SMOOTHING;
      paint(dispProgress);
      loopRaf = requestAnimationFrame(renderLoop);
    }

    function startLoop() {
      if (running) return;
      running = true;
      loopRaf = requestAnimationFrame(renderLoop);
    }

    function onScroll() {
      const t = trackRef?.current;
      if (!t) return;
      targetProgress = scrollProgressForStickyTrack(t);
      const centerIdx = Math.round(targetProgress * maxIdx);
      syncFrameWindow(centerIdx);
      startLoop();
    }

    // ilk yükleme
    syncFrameWindow(Math.round(targetProgress * maxIdx));
    paint(dispProgress);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (loopRaf) cancelAnimationFrame(loopRaf);
      cache.clear();
      ready.clear();
    };
  }, [trackRef, basePath, frameCount, prefersReducedMotion, paint]);

  useEffect(() => {
    if (!prefersReducedMotion) return;
    const cache = cacheRef.current;
    const ready = readyRef.current;
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => {
      cache.set(0, img);
      ready.add(0);
      paint(0);
    };
    img.src = frameSrc(basePath, 0);
  }, [prefersReducedMotion, basePath, paint]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => {
      paint(progressRef.current);
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [paint]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      />
    </div>
  );
}
