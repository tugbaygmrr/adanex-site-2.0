"use client";

import type { ReactNode, RefObject } from "react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HeroScrollCanvasBackdrop,
  scrollProgressForStickyTrack,
} from "@/components/hero-scroll-canvas";
import {
  heroScrollFrames,
  heroVideoPoster,
  heroVideoSrc,
} from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Sticky pin: dış sarmalayıcı bu kadar `vh`; scrub/video bitene kadar hero’dan “çıkılmaz”.
 * Hero görünür kutusu yine `min-h-dvh` (içteki HeroBlock).
 */
const SCRUB_TRACK_VH = 240;

/** JPEG / MP4 yokken gradient kaydırması için iz yüksekliği. */
const SCROLL_TRACK_VH = 220;

/** GSAP pin sırasında kaydırılacak ek viewport yüksekliği (%). */
const SCRUB_SCROLL_PERCENT = SCRUB_TRACK_VH - 100;

const scrollTrackBgClass =
  "bg-gradient-to-b from-[#0a0c0e] via-[#12161a] to-[#fafbfc]";

/** Sticky pin — üst atada overflow:hidden olmadan çalışır; tam bir ekran yüksekliği kilidi. */
const stickyHeroWrapClass =
  "sticky top-0 z-[1] flex min-h-[100dvh] w-full shrink-0 flex-col";

function ScrollHeroBackdrop() {
  return (
    <>
      <div
        className="absolute -inset-[18%] will-change-transform [transform:translate3d(0,0,0)]"
        style={{
          opacity: 0.55,
          transform:
            "translate3d(0, calc(var(--hero-progress, 0) * -22vmin), 0) scale(calc(1.04 + var(--hero-progress, 0) * 0.12))",
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,198,0,0.35) 0%, transparent 48%),
            radial-gradient(circle at 82% 28%, rgba(1,172,211,0.22) 0%, transparent 42%),
            linear-gradient(180deg, #0d1012 0%, #2c3e50 100%)`,
        }}
        aria-hidden
      />
      <div
        className="absolute -inset-[8%] will-change-transform [transform:translate3d(0,0,0)]"
        style={{
          opacity: 0.22,
          transform:
            "translate3d(0, calc(var(--hero-progress, 0) * 16vmin), 0) scale(calc(1.02 + var(--hero-progress, 0) * 0.08))",
          backgroundImage: `radial-gradient(ellipse 90% 70% at 50% 100%, rgba(255,198,0,0.20) 0%, transparent 55%)`,
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          transform:
            "translate3d(calc(var(--hero-progress, 0) * -6%), 0, 0)",
          backgroundImage: `linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45"
        style={{
          opacity: "calc(0.65 + var(--hero-progress, 0) * 0.35)",
        }}
        aria-hidden
      />
    </>
  );
}

function StaticHeroBackdrop() {
  return (
    <>
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,198,0,0.28) 0%, transparent 45%),
            radial-gradient(circle at 80% 30%, rgba(1,172,211,0.16) 0%, transparent 40%),
            linear-gradient(180deg, #0d1012 0%, #2c3e50 100%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/50" />
    </>
  );
}

function HeroBlock({
  children,
  backdrop,
  contentRef,
}: {
  children: ReactNode;
  backdrop: ReactNode;
  contentRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="relative flex min-h-[100dvh] flex-col bg-[#0a0c0e]">
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {backdrop}
      </div>
      <div ref={contentRef} className="relative z-10 flex min-h-0 flex-1 flex-col">
        {children}
      </div>
    </div>
  );
}

function resolveVideoSrc(): string | null {
  return typeof heroVideoSrc === "string" && heroVideoSrc.length > 0
    ? heroVideoSrc
    : null;
}

function resolveHeroScrollFrames() {
  return heroScrollFrames.frameCount >= 2 ? heroScrollFrames : null;
}

/**
 * Navbar + hero. Kaydırmalı modda sticky pin + uzun iz: scrub tamamlanana kadar içerik gelmez.
 * `prefers-reduced-motion`: statik ilk kare / gradient.
 */
export function HeroShell({ children }: { children: ReactNode }) {
  const videoSrc = resolveVideoSrc();
  const heroFrames = videoSrc ? null : resolveHeroScrollFrames();
  const videoRef = useRef<HTMLVideoElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackGradientRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  useEffect(() => {
    if (heroFrames || videoSrc || prefersReducedMotion) return;
    const track = trackGradientRef.current;
    if (!track) return;

    let raf = 0;

    const tick = () => {
      raf = 0;
      const p = scrollProgressForStickyTrack(track);
      track.style.setProperty("--hero-progress", String(p));
    };

    const onScroll = () => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        tick();
      });
    };

    tick();

    const ro = new ResizeObserver(tick);
    ro.observe(track);

    function onResize() {
      tick();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, [heroFrames, videoSrc, prefersReducedMotion]);

  useEffect(() => {
    if (heroFrames || !videoSrc || prefersReducedMotion) return;
    const video = videoRef.current;
    const pin = pinRef.current;
    if (!video || !pin) return;

    let alive = true;
    let ctx: gsap.Context | undefined;
    let setupRaf = 0;

    const setup = () => {
      if (!alive) return;
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      video.pause();
      ctx?.revert();

      ctx = gsap.context(() => {
        gsap.to(video, {
          currentTime: duration,
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: `+=${SCRUB_SCROLL_PERCENT}%`,
            scrub: 0.65,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }, pin);
    };

    const scheduleSetup = () => {
      if (!alive) return;
      if (setupRaf) cancelAnimationFrame(setupRaf);
      setupRaf = requestAnimationFrame(() => {
        setupRaf = 0;
        setup();
      });
    };

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      scheduleSetup();
    } else {
      video.addEventListener("loadedmetadata", scheduleSetup);
    }

    return () => {
      alive = false;
      if (setupRaf) cancelAnimationFrame(setupRaf);
      video.removeEventListener("loadedmetadata", scheduleSetup);
      ctx?.revert();
    };
  }, [heroFrames, videoSrc, prefersReducedMotion]);

  useEffect(() => {
    if (heroFrames || !videoSrc || !prefersReducedMotion) return;
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    const setT = () => {
      v.currentTime = 0;
    };
    if (v.readyState >= HTMLMediaElement.HAVE_METADATA) setT();
    else v.addEventListener("loadedmetadata", setT, { once: true });
  }, [heroFrames, videoSrc, prefersReducedMotion]);

  // Scroll ilerledikçe hero içeriğini (yazılar/paneller) yukarı kaldırıp soldur —
  // böylece scrub sırasında alttaki video net görünür. `--hero-fade` 0→1.
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!heroFrames && !videoSrc) return;
    const track = trackRef.current;
    const content = contentRef.current;
    if (!track || !content) return;

    let raf = 0;
    /** Yazılar bu ilerleme oranında tamamen kalkmış olur (0–1 scrub). */
    const FADE_END = 0.4;
    /** Video bitişinde logo bu orandan sonra belirir. */
    const OUTRO_START = 0.78;

    const tick = () => {
      raf = 0;
      const p = scrollProgressForStickyTrack(track);
      const f = Math.min(1, Math.max(0, p / FADE_END));
      content.style.setProperty("--hero-fade", String(f));
      const o = Math.min(
        1,
        Math.max(0, (p - OUTRO_START) / (1 - OUTRO_START)),
      );
      content.style.setProperty("--hero-outro", String(o));
    };

    const onScroll = () => {
      if (raf !== 0) return;
      raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, [heroFrames, videoSrc, prefersReducedMotion]);

  const scrollFx = !prefersReducedMotion;

  const videoScrubEl = videoSrc ? (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover [transform:translateZ(0)]"
      muted
      playsInline
      preload="auto"
      poster={heroVideoPoster ?? undefined}
      aria-hidden
    >
      <source src={videoSrc} type="video/mp4" />
    </video>
  ) : null;

  if (heroFrames && scrollFx) {
    return (
      <div
        ref={trackRef}
        className={`relative ${scrollTrackBgClass}`}
        style={{ minHeight: `${SCRUB_TRACK_VH}vh` }}
      >
        <div className={stickyHeroWrapClass}>
          <HeroBlock
            contentRef={contentRef}
            backdrop={
              <HeroScrollCanvasBackdrop
                trackRef={trackRef}
                basePath={heroFrames.basePath}
                frameCount={heroFrames.frameCount}
                prefersReducedMotion={false}
              />
            }
          >
            {children}
          </HeroBlock>
        </div>
      </div>
    );
  }

  if (heroFrames && !scrollFx) {
    return (
      <HeroBlock
        backdrop={
          <HeroScrollCanvasBackdrop
            basePath={heroFrames.basePath}
            frameCount={heroFrames.frameCount}
            prefersReducedMotion
          />
        }
      >
        {children}
      </HeroBlock>
    );
  }

  if (videoSrc && scrollFx) {
    return (
      <div ref={trackRef} className={`relative ${scrollTrackBgClass}`}>
        <div ref={pinRef} className="relative w-full">
          <HeroBlock contentRef={contentRef} backdrop={videoScrubEl}>
            {children}
          </HeroBlock>
        </div>
      </div>
    );
  }

  if (videoSrc && !scrollFx) {
    return <HeroBlock backdrop={videoScrubEl}>{children}</HeroBlock>;
  }

  if (scrollFx) {
    return (
      <div
        ref={trackGradientRef}
        className={`relative [--hero-progress:0] ${scrollTrackBgClass}`}
        style={{ minHeight: `${SCROLL_TRACK_VH}vh` }}
      >
        <div className={stickyHeroWrapClass}>
          <HeroBlock backdrop={<ScrollHeroBackdrop />}>{children}</HeroBlock>
        </div>
      </div>
    );
  }

  return (
    <HeroBlock backdrop={<StaticHeroBackdrop />}>{children}</HeroBlock>
  );
}
