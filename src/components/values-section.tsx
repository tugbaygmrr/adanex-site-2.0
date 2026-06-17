"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Bounds, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Group } from "three";

type Value = {
  Icon: (p: { className?: string }) => ReactNode;
  title: string;
  body: string;
  /** Vurguda kullanılacak ışık konumu (ampul etrafındaki 4 yönden biri) */
  light: [number, number, number];
  /** Renk vurgusu (HEX) */
  color: string;
};

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 3 L4 5.5 V12 C4 16.5 7.5 20 12 21.5 C16.5 20 20 16.5 20 12 V5.5 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 12 L11 14 L15.5 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BadgeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 14 L6 21 L12 18 L18 21 L16 14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M11 3 C5 3 3 8 3 13 C3 16 4 19 6 21 C7 17 9 14 13 12 M11 3 C18 3 21 8 21 13 C21 17 18 21 13 21 C9 21 6 18 6 14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function HeadsetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 14 V12 a8 8 0 0 1 16 0 V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 14 H7 V20 H5 a1 1 0 0 1-1-1 Z M20 14 H17 V20 H19 a1 1 0 0 0 1-1 Z M17 20 a4 4 0 0 1-4 4 H12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

const VALUES: readonly Value[] = [
  {
    Icon: ShieldIcon,
    title: "Güvenlik Önceliği",
    body: "ATEX/IECEx sertifikalı, tehlikeli alan koşullarına uygun ürünler. Sahada güvenlik her şeyden önce gelir.",
    light: [-3, 2, 2],
    color: "#FFC600",
  },
  {
    Icon: BadgeIcon,
    title: "Sertifikalı Kalite",
    body: "Uluslararası standartlara uygun seçilmiş ürün gamı. Kaliteden taviz vermeden uzun ömürlü çözümler.",
    light: [-3, -2, 2],
    color: "#f97316", // Turuncu
  },
  {
    Icon: LeafIcon,
    title: "Sürdürülebilir Gelecek",
    body: "Verimli enerji çözümleri, dayanıklı ürün seçimi ve uzun yaşam döngüsü ile sürdürülebilir endüstri.",
    light: [3, 2, 2],
    color: "#10b981", // Yeşil (emerald)
  },
  {
    Icon: HeadsetIcon,
    title: "Uzman Destek",
    body: "Ürün seçimi, montaj ve sonrasında deneyimli ekibimiz yanınızda. Tek aramayla doğru yanıt.",
    light: [3, -2, 2],
    color: "#6366f1", // Mor-mavi (indigo)
  },
];

/** GLB modeli + hover'da hafif yön/scale animasyonu */
function BulbModel({ activeIdx }: { activeIdx: number | null }) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF("/models/bulb.glb");

  useFrame((_, dt) => {
    const g = groupRef.current;
    if (!g) return;
    // Yumuşak yavaş dönüş
    g.rotation.y += dt * 0.25;
    // Aktif değer yönüne göre hafif yana eğilim
    const target = activeIdx === null ? 0 : VALUES[activeIdx]!.light[0]! * 0.06;
    g.rotation.z += (target - g.rotation.z) * Math.min(1, dt * 4);
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

function Loader() {
  const { progress } = useProgress();
  return (
    <mesh>
      <sphereGeometry args={[0.4, 16, 16]} />
      <meshStandardMaterial color="#FFC600" emissive="#FFC600" emissiveIntensity={0.5 + progress / 200} />
    </mesh>
  );
}

function Scene({ activeIdx }: { activeIdx: number | null }) {
  const active = activeIdx !== null ? VALUES[activeIdx]! : null;

  return (
    <>
      {/* Genel sahne ışığı */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[0, 4, 5]} intensity={0.5} />

      {/* 4 yön ışığı — hover'a göre canlanan renkli vurgular */}
      {VALUES.map((v, i) => (
        <pointLight
          key={i}
          position={v.light}
          color={v.color}
          intensity={activeIdx === i ? 6 : 0.4}
          distance={8}
          decay={2}
        />
      ))}

      <Suspense fallback={<Loader />}>
        <Bounds fit clip observe margin={1.15}>
          <BulbModel activeIdx={activeIdx} />
        </Bounds>
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={false}
        rotateSpeed={0.4}
      />

      {/* Aktif değer renginde hafif zemin ışıması */}
      {active && (
        <pointLight position={[0, -1.5, 0]} color={active.color} intensity={2.5} distance={4} />
      )}
    </>
  );
}

function ValueCard({
  value,
  index,
  isActive,
  onEnter,
  onLeave,
}: {
  value: Value;
  index: number;
  isActive: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const { Icon, title, body } = value;
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onMouseLeave={onLeave}
      onBlur={onLeave}
      className={`group relative w-full rounded-2xl bg-white p-5 text-left ring-1 transition-all sm:p-6 ${
        isActive
          ? "shadow-[0_24px_56px_-22px_rgba(255,198,0,0.45)] ring-[#FFC600]/60"
          : "ring-slate-200/70 hover:ring-[#FFC600]/30"
      }`}
      aria-pressed={isActive}
      aria-label={`${index + 1}. ${title}`}
    >
      <div className="mb-3 flex items-center gap-3">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors"
          style={{
            backgroundColor: isActive ? value.color : "#fff7d6",
            color: isActive ? "#ffffff" : "#778C9A",
          }}
        >
          <Icon className="h-6 w-6" />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC600]">
          0{index + 1}
        </span>
      </div>
      <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-[#0f172a]">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#46515c]">{body}</p>
    </button>
  );
}

export function ValuesSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FFC600]">
            Değerlerimiz
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
            Bizi biz yapan değerler
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46515c] sm:text-[15px]">
            Bir karta gelin — ampul, o değerin renginde aydınlanacak.
          </p>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1fr_minmax(360px,520px)_1fr] lg:gap-8">
          {/* Sol kolon — 2 değer kartı */}
          <div className="space-y-4">
            <ValueCard
              value={VALUES[0]!}
              index={0}
              isActive={activeIdx === 0}
              onEnter={() => setActiveIdx(0)}
              onLeave={() => setActiveIdx(null)}
            />
            <ValueCard
              value={VALUES[1]!}
              index={1}
              isActive={activeIdx === 1}
              onEnter={() => setActiveIdx(1)}
              onLeave={() => setActiveIdx(null)}
            />
          </div>

          {/* Orta — 3D ampul */}
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] ring-1 ring-slate-200/40">
            {/* Vurgu halkası */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-700"
              style={{
                opacity: activeIdx !== null ? 1 : 0,
                background: activeIdx !== null
                  ? `radial-gradient(circle at center, ${VALUES[activeIdx]!.color}25 0%, transparent 65%)`
                  : "none",
              }}
              aria-hidden
            />
            <Canvas
              camera={{ position: [0, 0, 4.5], fov: 38 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: true }}
            >
              <Scene activeIdx={activeIdx} />
            </Canvas>
            {/* Etiket — alt köşede aktif değer */}
            <div
              className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all"
              style={{
                opacity: activeIdx !== null ? 1 : 0.5,
                backgroundColor: activeIdx !== null ? VALUES[activeIdx]!.color : "rgba(255,255,255,0.1)",
              }}
            >
              {activeIdx !== null ? VALUES[activeIdx]!.title : "Ampule veya karta gelin"}
            </div>
          </div>

          {/* Sağ kolon — 2 değer kartı */}
          <div className="space-y-4">
            <ValueCard
              value={VALUES[2]!}
              index={2}
              isActive={activeIdx === 2}
              onEnter={() => setActiveIdx(2)}
              onLeave={() => setActiveIdx(null)}
            />
            <ValueCard
              value={VALUES[3]!}
              index={3}
              isActive={activeIdx === 3}
              onEnter={() => setActiveIdx(3)}
              onLeave={() => setActiveIdx(null)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

useGLTF.preload("/models/bulb.glb");
