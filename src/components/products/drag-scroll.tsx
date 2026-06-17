"use client";

import { useRef, type ReactNode } from "react";

/**
 * Yatay kaydırılabilir kapsayıcı.
 * - Dokunmatik: tarayıcının native yatay kaydırması (momentum) kullanılır — araya girilmez.
 * - Fare: tıkla-sürükle ile yatay kaydırma (masaüstünde sezgisel; ok tuşu/scrollbar gerekmez).
 */
export function DragScroll({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return; // dokunmatik native kaydırmaya bırakılır
    const el = ref.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
    el.style.userSelect = "none";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const el = ref.current;
    if (!el) return;
    el.scrollLeft = drag.current.startLeft - (e.clientX - drag.current.startX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current.active) return;
    drag.current.active = false;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {}
    el.style.cursor = "";
    el.style.userSelect = "";
  };

  return (
    <div
      ref={ref}
      className={className}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {children}
    </div>
  );
}
