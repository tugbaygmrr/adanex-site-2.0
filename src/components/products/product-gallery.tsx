import Image from "next/image";

const YELLOW = "#F5C518";
const CYAN = "#01ACD3";

/** Premium koyu tema ürün sahnesi — dairesel, kenarları yumuşayan efektler (kare kesim yok). */
function SceneFx() {
  const sweepMask =
    "radial-gradient(closest-side, transparent 34%, black 56%, transparent 78%)";
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {/* ana yumuşak halo */}
      <div
        className="absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-2xl"
        style={{ background: `radial-gradient(closest-side, ${YELLOW}26, transparent 70%)` }}
      />
      {/* aurora — yumuşak, merkeze yakın */}
      <div className="adx-anim-float-slow absolute right-[12%] top-[10%] h-44 w-44 rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(closest-side, ${YELLOW}66, transparent 70%)` }} />
      <div className="adx-anim-float absolute left-[10%] bottom-[14%] h-48 w-48 rounded-full opacity-30 blur-3xl" style={{ background: `radial-gradient(closest-side, ${CYAN}, transparent 70%)` }} />

      {/* dönen ışık taraması — daire içinde, kenarları sönümlü */}
      <div
        className="adx-anim-spin-slow absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: `conic-gradient(from 0deg, transparent 0 296deg, ${YELLOW}2e 344deg, transparent 360deg)`, maskImage: sweepMask, WebkitMaskImage: sweepMask }}
      />
      <div
        className="adx-anim-spin-rev absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: `conic-gradient(from 180deg, transparent 0 318deg, ${CYAN}28 350deg, transparent 360deg)`, maskImage: sweepMask, WebkitMaskImage: sweepMask }}
      />

      {/* ince parlayan yörünge halkaları + düğümler */}
      <div className="absolute left-1/2 top-1/2 h-[94%] w-[94%] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
          <circle cx="200" cy="200" r="198" stroke={YELLOW} strokeOpacity="0.14" strokeWidth="1" strokeDasharray="1.5 14" />
        </svg>
        <div className="adx-anim-spin-slow absolute inset-0" style={{ transformOrigin: "center" }}>
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: YELLOW, boxShadow: `0 0 18px 5px ${YELLOW}cc` }} />
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 h-[66%] w-[66%] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none">
          <circle cx="200" cy="200" r="198" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
        </svg>
        <div className="adx-anim-spin-rev absolute inset-0" style={{ transformOrigin: "center" }}>
          <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full" style={{ backgroundColor: CYAN, boxShadow: `0 0 16px 5px ${CYAN}cc` }} />
        </div>
      </div>

      {/* merkezden pulse */}
      {[0, 2].map((d) => (
        <span key={d} className="adx-anim-pulse-ring absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ border: `1px solid ${YELLOW}66`, animationDelay: `${d}s` }} />
      ))}

      {/* parıldayan parçacıklar */}
      {[
        { l: "16%", t: "24%", s: 2, c: "#fff", d: 0 },
        { l: "80%", t: "32%", s: 2.5, c: YELLOW, d: 0.7 },
        { l: "26%", t: "68%", s: 2, c: CYAN, d: 1.3 },
        { l: "72%", t: "70%", s: 2, c: "#fff", d: 2 },
        { l: "52%", t: "16%", s: 2, c: CYAN, d: 2.6 },
      ].map((p, i) => (
        <span key={i} className="adx-anim-blink absolute rounded-full" style={{ left: p.l, top: p.t, width: p.s, height: p.s, backgroundColor: p.c, opacity: 0.85, animationDelay: `${p.d}s` }} />
      ))}

      {/* dönen kesik altıgen HUD */}
      <div className="adx-anim-spin-rev absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2" style={{ transformOrigin: "center" }}>
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" fill="none">
          <path d="M100 8 168 47v106l-68 39-68-39V47z" stroke={YELLOW} strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 10" />
        </svg>
      </div>

      {/* radar tarama ışını */}
      <div
        className="adx-anim-spin-slow absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `conic-gradient(from 0deg, ${CYAN}26 0deg, transparent 42deg)`,
          maskImage: "radial-gradient(closest-side, transparent 32%, black 72%)",
          WebkitMaskImage: "radial-gradient(closest-side, transparent 32%, black 72%)",
        }}
      />

      {/* üçüncü yörünge düğümü — beyaz */}
      <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2">
        <div className="adx-anim-spin-slow absolute inset-0" style={{ transformOrigin: "center", animationDuration: "20s" }}>
          <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full" style={{ backgroundColor: "#fff", boxShadow: "0 0 12px 3px #ffffffaa" }} />
        </div>
      </div>

      {/* köşe HUD braketleri */}
      {["left-2 top-2 border-l-2 border-t-2", "right-2 top-2 border-r-2 border-t-2", "left-2 bottom-2 border-l-2 border-b-2", "right-2 bottom-2 border-r-2 border-b-2"].map((c) => (
        <span key={c} className={`absolute h-5 w-5 ${c}`} style={{ borderColor: `${YELLOW}59` }} />
      ))}

      {/* yükselen parçacıklar */}
      {[{ l: "30%", d: 0, c: CYAN }, { l: "68%", d: 1.2, c: YELLOW }, { l: "48%", d: 2.4, c: "#fff" }].map((p, i) => (
        <span key={i} className="adx-anim-particle absolute bottom-[16%] h-1.5 w-1.5 rounded-full" style={{ left: p.l, backgroundColor: p.c, animationDelay: `${p.d}s` }} />
      ))}

      {/* podyum ışığı */}
      <div className="absolute bottom-[9%] left-1/2 h-10 w-[58%] -translate-x-1/2 rounded-[50%] opacity-70 blur-xl" style={{ background: `radial-gradient(closest-side, ${YELLOW}40, transparent 75%)` }} />
      <div className="absolute bottom-[13%] left-1/2 h-px w-[44%] -translate-x-1/2" style={{ background: `linear-gradient(90deg, transparent, ${YELLOW}90, transparent)` }} />
    </div>
  );
}

export function ProductGallery({ image, name }: { image: string; name: string }) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <SceneFx />
      <div className="relative aspect-square w-full">
        <Image
          src={image}
          alt={name}
          fill
          priority
          sizes="(min-width:1024px) 40vw, 90vw"
          className="adx-anim-float object-contain p-10 [filter:drop-shadow(0_40px_52px_rgba(0,0,0,0.55))]"
        />
      </div>
    </div>
  );
}
