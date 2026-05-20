import { BadgeCheck, HeartPulse, PackageCheck, Sparkles } from "lucide-react";

const fallbackThemes = {
  beauty: ["#fffaf0", "#f3c7a7", "#8a5a36"],
  detox: ["#fffaf0", "#f4df9b", "#0f5a49"],
  herbal: ["#fff6dc", "#c7902f", "#5a3515"],
  heart: ["#f8f2d8", "#d6b35f", "#164b42"],
  sun: ["#fff7cf", "#f0c866", "#204b36"],
  energy: ["#fffaf0", "#e2b957", "#173f38"],
  immune: ["#f7ffd8", "#b8d46b", "#25513d"],
  collagen: ["#fff5ef", "#f3c7a7", "#8a5a36"],
  growth: ["#fff8df", "#c9b070", "#23443a"],
  joint: ["#fff1d6", "#a67c38", "#4e351f"],
  kids: ["#f2fffb", "#78b9a6", "#15463d"],
  nutrition: ["#effbff", "#8cc7d3", "#173f38"]
};

function MockupLabel({ product }) {
  return (
    <div className="absolute left-4 right-4 top-14 rounded-md bg-white/90 px-2 py-3 text-center shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emeraldDeep">Xuân</p>
      <p className="mt-1 text-sm font-extrabold leading-4 text-emeraldDeep">{product.name}</p>
    </div>
  );
}

function MockupShape({ product, colors }) {
  const [light, accent, deep] = colors;

  if (product.mockupType === "box") {
    return (
      <div
        className="relative h-48 w-40 rounded-lg border border-white/70 shadow-2xl"
        style={{ background: `linear-gradient(145deg, ${light}, #ffffff 48%, ${accent} 49%, ${deep})` }}
      >
        <div className="absolute right-0 top-0 h-full w-8 rounded-r-lg bg-black/10" />
        <MockupLabel product={product} />
        <div className="absolute bottom-4 left-4 right-4 h-2 rounded-full bg-white/60" />
      </div>
    );
  }

  if (product.mockupType === "pouch") {
    return (
      <div
        className="relative h-48 w-36 rounded-b-lg rounded-t-[34px] border border-white/70 shadow-2xl"
        style={{ background: `linear-gradient(150deg, ${light}, #ffffff 42%, ${accent} 43%, ${deep})` }}
      >
        <div className="absolute left-4 right-4 top-5 h-2 rounded-full bg-white/70" />
        <MockupLabel product={product} />
        <div className="absolute bottom-4 left-6 right-6 h-2 rounded-full bg-white/60" />
      </div>
    );
  }

  if (product.mockupType === "jar") {
    return (
      <div
        className="relative h-40 w-40 rounded-[26px] border border-white/70 shadow-2xl"
        style={{ background: `linear-gradient(150deg, ${light}, #ffffff 48%, ${accent} 49%, ${deep})` }}
      >
        <div className="absolute -top-7 left-1/2 h-8 w-28 -translate-x-1/2 rounded-t-xl bg-[#1f251f] shadow-lg" />
        <MockupLabel product={product} />
      </div>
    );
  }

  return (
    <div
      className="relative h-52 w-32 rounded-[22px] border border-white/70 shadow-2xl"
      style={{ background: `linear-gradient(155deg, ${light}, #ffffff 46%, ${accent} 47%, ${deep})` }}
    >
      <div className="absolute -top-6 left-1/2 h-8 w-16 -translate-x-1/2 rounded-t-lg bg-[#1f251f] shadow-lg" />
      <MockupLabel product={product} />
      <div className="absolute bottom-4 left-4 right-4 h-2 rounded-full bg-white/60" />
    </div>
  );
}

function FallbackProductImage({ product }) {
  const colors = fallbackThemes[product.fallbackTheme] || ["#fffaf0", product.themeColor, "#0a3d34"];

  return (
    <div
      className="relative flex h-full min-h-[300px] items-end justify-center overflow-hidden rounded-xl p-6"
      style={{
        background: `radial-gradient(circle at top left, rgba(255,255,255,0.98), transparent 34%), linear-gradient(135deg, ${colors[0]}, ${colors[1]} 48%, ${colors[2]})`
      }}
      aria-label={`${product.name} mockup`}
    >
      <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-emeraldDeep/10 bg-white/80 px-3 py-1 text-xs font-bold text-emeraldDeep shadow-sm">
        <PackageCheck className="h-3.5 w-3.5" />
        Mockup sản phẩm
      </div>
      <div className="absolute right-4 top-4 grid gap-2 text-emeraldDeep/75">
        <BadgeCheck className="h-5 w-5" />
        <HeartPulse className="h-5 w-5" />
        <Sparkles className="h-5 w-5" />
      </div>
      <MockupShape product={product} colors={colors} />
    </div>
  );
}

export default FallbackProductImage;
