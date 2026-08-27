"use client";

import type { PatternKind } from "@/lib/catalog-generator";

/**
 * Renders a single nail design as a layered CSS + SVG pattern.
 * Each pattern is visually distinct — no two styles look alike.
 * Supports 53 pattern types including the new ultra-creative 3rd gen.
 */

type Props = {
  pattern: PatternKind;
  colors: [string, string, string];
  className?: string;
  shape?: "thumb" | "other";
};

const SHAPE_RADIUS = {
  thumb: "40% 40% 35% 35% / 30% 30% 45% 45%",
  other: "50% 50% 40% 40% / 30% 30% 45% 45%",
};

export default function DesignPattern({ pattern, colors, className = "", shape = "other" }: Props) {
  const [c1, c2, c3] = colors;
  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: baseBackground(pattern, c1, c2, c3),
        borderRadius: SHAPE_RADIUS[shape],
      }}
    >
      {renderPatternOverlay(pattern, c1, c2, c3)}
      {/* Subtle glossy highlight on top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 50%)",
        }}
      />
    </div>
  );
}

function baseBackground(pattern: PatternKind, c1: string, c2: string, c3: string): string {
  switch (pattern) {
    case "solid":
      return c1;
    case "gradient":
    case "ombre-vertical":
      return `linear-gradient(180deg, ${c2} 0%, ${c1} 50%, ${c3} 100%)`;
    case "ombre-horizontal":
      return `linear-gradient(90deg, ${c2} 0%, ${c1} 50%, ${c3} 100%)`;
    case "ombre-radial":
      return `radial-gradient(circle at 30% 30%, ${c2} 0%, ${c1} 50%, ${c3} 100%)`;
    case "french-classic":
      return `linear-gradient(180deg, ${c1} 0% 75%, ${c2} 75% 100%)`;
    case "french-modern":
      return `linear-gradient(165deg, ${c1} 0% 60%, ${c2} 60% 100%)`;
    case "french-double":
      return `linear-gradient(180deg, ${c1} 0% 70%, ${c2} 70% 82%, ${c3} 82% 100%)`;
    case "glitter-dust":
      return `linear-gradient(135deg, ${c1}, ${c2})`;
    case "glitter-chunky":
      return `linear-gradient(135deg, ${c1}, ${c2})`;
    case "chrome-mirror":
      return `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`;
    case "chrome-holographic":
      return `conic-gradient(from 45deg at 50% 50%, ${c1}, ${c2}, ${c3}, ${c1})`;
    case "matte-velvet":
      return c1;
    // Nouveaux fonds
    case "bubble-glass":
      return `linear-gradient(135deg, ${c1}88 0%, ${c2}44 50%, ${c3}66 100%)`;
    case "kintsugi-cracks":
      return c1;
    case "nebula-cloud":
      return `radial-gradient(ellipse at 30% 40%, ${c2}cc 0%, ${c1} 40%, ${c3}88 100%)`;
    case "acid-swirl":
      return `conic-gradient(from 0deg at 50% 50%, ${c1}, ${c2}, ${c3}, ${c2}, ${c1})`;
    case "aura-rings":
      return `radial-gradient(circle at 50% 60%, ${c3} 0%, ${c2} 30%, ${c1} 55%, ${c3}44 80%, transparent 100%)`;
    case "lace-filigree":
      return `${c1}`;
    case "neon-outline":
      return `#0a0a0a`;
    case "torn-edge":
      return `linear-gradient(160deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`;
    case "brushstroke":
      return c1;
    case "terrazzo-chips":
      return c2;
    case "knit-texture":
      return `linear-gradient(180deg, ${c1} 0%, ${c2} 50%, ${c1} 100%)`;
    case "surreal-eye":
      return `radial-gradient(ellipse at 50% 50%, ${c3}88 0%, ${c1} 60%)`;
    case "glitch-bars":
      return c1;
    case "tarot-symbols":
      return `linear-gradient(170deg, ${c3} 0%, ${c1} 50%, ${c2} 100%)`;
    case "micro-dots":
      return c1;
    case "iris-bloom":
      return `radial-gradient(ellipse at 50% 80%, ${c2} 0%, ${c1} 60%, ${c3}44 100%)`;
    case "ink-splat":
      return c3;
    case "origami-folds":
      return `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`;
    default:
      return `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`;
  }
}

function renderPatternOverlay(pattern: PatternKind, c1: string, c2: string, c3: string) {
  switch (pattern) {
    // Classiques
    case "chevron":       return <ChevronPattern c1={c1} c2={c2} c3={c3} />;
    case "stripes":       return <StripesPattern c1={c1} c2={c2} />;
    case "dots":          return <DotsPattern c1={c1} c2={c2} />;
    case "grid":          return <GridPattern c1={c1} c2={c2} />;
    case "checker":       return <CheckerPattern c1={c1} c2={c2} />;
    case "wave":          return <WavePattern c1={c1} c2={c2} />;
    case "diamond":       return <DiamondPattern c1={c1} c2={c2} />;
    case "tribal":        return <TribalPattern c1={c1} c2={c2} />;
    case "florals":       return <FloralsPattern c1={c1} c2={c2} />;
    case "starburst":     return <StarburstPattern c1={c1} c2={c2} />;
    case "constellation": return <ConstellationPattern c1={c1} c2={c2} />;
    case "marble":        return <MarblePattern c1={c1} c2={c2} c3={c3} />;
    case "watercolor":    return <WatercolorPattern c1={c1} c2={c2} />;
    case "halftone":      return <HalftonePattern c1={c1} c2={c2} />;
    case "circuit":       return <CircuitPattern c1={c1} c2={c2} />;
    case "leopard":       return <LeopardPattern c1={c1} c2={c2} />;
    case "honeycomb":     return <HoneycombPattern c1={c1} c2={c2} />;
    case "herringbone":   return <HerringbonePattern c1={c1} c2={c2} />;
    case "psychedelic":   return <PsychedelicPattern c1={c1} c2={c2} c3={c3} />;
    case "ascii":         return <AsciiPattern c1={c1} c2={c2} />;
    case "splatter":      return <SplatterPattern c1={c1} c2={c2} c3={c3} />;
    case "swirl":         return <SwirlPattern c1={c1} c2={c2} />;
    case "negative-space":return <NegativeSpacePattern c1={c1} c2={c2} />;
    case "glitter-dust":  return <GlitterDustPattern c1={c1} c2={c2} />;
    case "glitter-chunky":return <GlitterChunkyPattern c1={c1} c2={c2} />;
    // Nouveaux motifs
    case "kintsugi-cracks":  return <KintsugiCracksPattern c1={c1} c2={c2} c3={c3} />;
    case "iris-bloom":       return <IrisBloomPattern c1={c1} c2={c2} c3={c3} />;
    case "glitch-bars":      return <GlitchBarsPattern c1={c1} c2={c2} c3={c3} />;
    case "ink-splat":        return <InkSplatPattern c1={c1} c2={c2} c3={c3} />;
    case "bubble-glass":     return <BubbleGlassPattern c1={c1} c2={c2} c3={c3} />;
    case "tarot-symbols":    return <TarotSymbolsPattern c1={c1} c2={c2} c3={c3} />;
    case "lace-filigree":    return <LaceFiligrePattern c1={c1} c2={c2} />;
    case "nebula-cloud":     return <NebulaCloudPattern c1={c1} c2={c2} c3={c3} />;
    case "acid-swirl":       return <AcidSwirlPattern c1={c1} c2={c2} c3={c3} />;
    case "origami-folds":    return <OrigamiFoldsPattern c1={c1} c2={c2} c3={c3} />;
    case "aura-rings":       return <AuraRingsPattern c1={c1} c2={c2} c3={c3} />;
    case "micro-dots":       return <MicroDotsPattern c1={c1} c2={c2} />;
    case "torn-edge":        return <TornEdgePattern c1={c1} c2={c2} c3={c3} />;
    case "brushstroke":      return <BrushstrokePattern c1={c1} c2={c2} c3={c3} />;
    case "terrazzo-chips":   return <TerrazzoChipsPattern c1={c1} c2={c2} c3={c3} />;
    case "knit-texture":     return <KnitTexturePattern c1={c1} c2={c2} />;
    case "surreal-eye":      return <SurrealEyePattern c1={c1} c2={c2} c3={c3} />;
    case "neon-outline":     return <NeonOutlinePattern c1={c1} c2={c2} c3={c3} />;
    case "geometric":        return <OrigamiFoldsPattern c1={c1} c2={c2} c3={c3} />;
    default:
      return null;
  }
}

/* ═══════════════════════════════════════════════════════════════════
   PATTERNS SVG CLASSIQUES
═══════════════════════════════════════════════════════════════════ */

function ChevronPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`chev-${c2}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 10 L10 0 L20 10 L10 20 Z" fill={c2} opacity="0.55" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#chev-${c2})`} />
    </svg>
  );
}

function StripesPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`stripes-${c2}`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="12" fill={c2} opacity="0.5" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#stripes-${c2})`} />
    </svg>
  );
}

function DotsPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`dots-${c2}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2.5" fill={c2} opacity="0.75" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#dots-${c2})`} />
    </svg>
  );
}

function GridPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`grid-${c2}`} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M 14 0 L 0 0 0 14" fill="none" stroke={c2} strokeWidth="0.6" opacity="0.7" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#grid-${c2})`} />
    </svg>
  );
}

function CheckerPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`check-${c2}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill={c2} opacity="0.65" />
          <rect x="8" y="8" width="8" height="8" fill={c2} opacity="0.65" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#check-${c2})`} />
    </svg>
  );
}

function WavePattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {[50, 65, 80, 35].map((y, i) => (
        <path
          key={i}
          d={`M 0 ${y} Q 25 ${y - 15} 50 ${y} T 100 ${y}`}
          stroke={c2}
          strokeWidth={2.5 - i * 0.4}
          fill="none"
          opacity={0.7 - i * 0.12}
        />
      ))}
    </svg>
  );
}

function DiamondPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`dia-${c2}`} width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M 11 0 L 22 11 L 11 22 L 0 11 Z" fill="none" stroke={c2} strokeWidth="1.2" opacity="0.75" />
          <circle cx="11" cy="11" r="1.5" fill={c2} opacity="0.5" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#dia-${c2})`} />
    </svg>
  );
}

function TribalPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g stroke={c2} strokeWidth="1.5" fill="none" opacity="0.8">
        <path d="M 10 50 L 30 30 L 50 50 L 70 30 L 90 50" />
        <path d="M 10 65 L 30 85 L 50 65 L 70 85 L 90 65" />
        <path d="M 10 35 L 30 15 L 50 35 L 70 15 L 90 35" />
        {[20, 50, 80].map((x) =>
          [20, 50, 80].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill={c2} />
          ))
        )}
      </g>
    </svg>
  );
}

function FloralsPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill={c2} opacity="0.75">
        {[
          [25, 25], [50, 20], [75, 25],
          [20, 55], [50, 50], [80, 55],
          [25, 80], [55, 78],
        ].map(([cx, cy], k) => (
          <g key={k} transform={`translate(${cx} ${cy})`}>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={0} cy={-5} rx={2.5} ry={4}
                transform={`rotate(${deg})`}
                opacity="0.8"
              />
            ))}
            <circle cx="0" cy="0" r="2.5" fill={c2} />
          </g>
        ))}
      </g>
    </svg>
  );
}

function StarburstPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g transform="translate(50 45)" fill={c2} opacity="0.85">
        {Array.from({ length: 16 }).map((_, i) => (
          <rect
            key={i}
            x="-1"
            y="-42"
            width="2"
            height={i % 2 === 0 ? 22 : 14}
            transform={`rotate(${i * 22.5})`}
            opacity={i % 2 === 0 ? 0.9 : 0.5}
          />
        ))}
        <circle r="8" />
        <circle r="4" fill={c1} />
      </g>
    </svg>
  );
}

function ConstellationPattern({ c1, c2 }: { c1: string; c2: string }) {
  const stars = [[20, 20], [50, 40], [80, 25], [65, 70], [20, 80], [40, 60], [85, 65], [35, 45]];
  const lines: [number, number][] = [[0, 1], [1, 2], [1, 3], [3, 4], [5, 6]];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g stroke={c2} strokeWidth="0.5" opacity="0.7">
        {lines.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={stars[a]![0]} y1={stars[a]![1]} x2={stars[b]![0]} y2={stars[b]![1]} />
        ))}
      </g>
      <g fill={c2}>
        {stars.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 1 ? 2.5 : 1.5} opacity={0.9 - i * 0.05} />
        ))}
      </g>
    </svg>
  );
}

function MarblePattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill="none" stroke={c2} strokeWidth="1.2" opacity="0.55">
        <path d="M -10 20 Q 30 10 60 35 T 110 25" />
        <path d="M -10 45 Q 40 55 70 45 T 110 55" />
        <path d="M -10 70 Q 20 78 50 68 T 110 75" />
      </g>
      <g fill={c3} opacity="0.2">
        <ellipse cx="30" cy="35" rx="22" ry="9" />
        <ellipse cx="70" cy="65" rx="16" ry="7" />
        <ellipse cx="50" cy="55" rx="10" ry="5" />
      </g>
    </svg>
  );
}

function WatercolorPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="wc-blur">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g filter="url(#wc-blur)" opacity="0.6">
        <ellipse cx="30" cy="40" rx="30" ry="22" fill={c2} />
        <ellipse cx="65" cy="60" rx="24" ry="20" fill={c2} opacity="0.75" />
        <ellipse cx="50" cy="28" rx="18" ry="12" fill={c2} opacity="0.55" />
        <ellipse cx="70" cy="30" rx="12" ry="8" fill={c2} opacity="0.4" />
      </g>
    </svg>
  );
}

function HalftonePattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <radialGradient id={`ht-${c2}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={c2} stopOpacity="0.9" />
          <stop offset="60%" stopColor={c2} stopOpacity="0.3" />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </radialGradient>
        <pattern id={`htdots-${c2}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill={c2} opacity="0.7" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#htdots-${c2})`} opacity="0.4" />
      <rect width="100" height="100" fill={`url(#ht-${c2})`} />
    </svg>
  );
}

function CircuitPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g stroke={c2} strokeWidth="0.7" fill="none" opacity="0.8">
        <path d="M 5 20 L 35 20 L 35 55 L 65 55" />
        <path d="M 25 75 L 60 75 L 60 35 L 90 35" />
        <path d="M 5 80 L 22 80 L 22 60 L 45 60" />
        <path d="M 70 10 L 70 30 L 90 30" />
        <path d="M 15 40 L 15 65" />
        <path d="M 80 60 L 80 80 L 55 80" />
      </g>
      {[[35, 20], [65, 55], [60, 35], [22, 60], [45, 60], [70, 30], [55, 80]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill={c2} opacity="0.9" />
      ))}
      <rect x="10" y="65" width="8" height="8" fill="none" stroke={c2} strokeWidth="0.8" opacity="0.7" />
      <rect x="75" y="65" width="8" height="8" fill="none" stroke={c2} strokeWidth="0.8" opacity="0.7" />
    </svg>
  );
}

function LeopardPattern({ c1, c2 }: { c1: string; c2: string }) {
  const spots = [
    [20, 25, 20], [55, 18, -15], [80, 38, 30],
    [22, 55, 10], [58, 65, -25], [38, 82, 15],
    [83, 80, -20], [10, 75, 5],
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill={c2} opacity="0.78">
        {spots.map(([cx, cy, rot], i) => (
          <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
            <ellipse cx={cx} cy={cy} rx={6} ry={4} />
            <circle cx={cx - 5} cy={cy - 2} r={1.5} />
            <circle cx={cx + 5} cy={cy - 2} r={1.5} />
            <circle cx={cx} cy={cy + 4} r={1.5} />
          </g>
        ))}
      </g>
    </svg>
  );
}

function HoneycombPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`honey-${c2}`} width="14" height="12.12" patternUnits="userSpaceOnUse">
          <polygon points="7,0 14,3.5 14,8.5 7,12 0,8.5 0,3.5" fill="none" stroke={c2} strokeWidth="0.9" opacity="0.75" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#honey-${c2})`} />
    </svg>
  );
}

function HerringbonePattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`herring-${c2}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect x="0" y="6" width="14" height="3" fill={c2} opacity="0.65" transform="rotate(45 7 7)" />
          <rect x="6" y="14" width="14" height="3" fill={c2} opacity="0.65" transform="rotate(-45 13 13)" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#herring-${c2})`} />
    </svg>
  );
}

function PsychedelicPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <radialGradient id={`psy1-${c2}`} cx="30%" cy="30%" r="45%">
          <stop offset="0%" stopColor={c2} stopOpacity="0.9" />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`psy2-${c3}`} cx="70%" cy="65%" r="45%">
          <stop offset="0%" stopColor={c3} stopOpacity="0.85" />
          <stop offset="100%" stopColor={c3} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`psy3-${c1}`} cx="55%" cy="25%" r="35%">
          <stop offset="0%" stopColor={c1} stopOpacity="0.6" />
          <stop offset="100%" stopColor={c1} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#psy1-${c2})`} />
      <rect width="100" height="100" fill={`url(#psy2-${c3})`} />
      <rect width="100" height="100" fill={`url(#psy3-${c1})`} />
    </svg>
  );
}

function AsciiPattern({ c1, c2 }: { c1: string; c2: string }) {
  const chars = ["01", "10", "11", "0", "1", "//", ">>", "<<", "##", "::"];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill={c2} opacity="0.45" fontFamily="monospace" fontSize="5.5" textAnchor="middle">
        {Array.from({ length: 10 }).map((_, row) =>
          Array.from({ length: 10 }).map((_, col) => (
            <text key={`${row}-${col}`} x={col * 10 + 5} y={row * 10 + 8}>
              {chars[(row * 10 + col) % chars.length]}
            </text>
          ))
        )}
      </g>
    </svg>
  );
}

function SplatterPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  const drops = [
    [20, 25, 3, c2, 0.85], [75, 18, 2.2, c3, 0.75],
    [55, 50, 4.5, c2, 0.65], [28, 72, 2.8, c3, 0.85],
    [82, 76, 3.2, c2, 0.75], [14, 55, 1.8, c3, 0.6],
    [63, 30, 1.2, c2, 0.55], [42, 85, 2, c3, 0.7],
    [88, 42, 1.5, c2, 0.5],
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {drops.map(([x, y, r, color, op], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={color as string} opacity={op as number} />
      ))}
    </svg>
  );
}

function SwirlPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill="none" stroke={c2} strokeWidth="1.8" opacity="0.75">
        <path d="M 50 15 Q 75 30 70 55 Q 65 80 42 80 Q 18 75 22 52 Q 28 32 50 38 Q 65 42 62 58 Q 58 73 44 70 Q 32 67 35 56" />
        <path d="M 50 5 Q 88 20 85 58 Q 82 88 50 90 Q 15 88 12 55 Q 10 28 38 20" />
      </g>
      <circle cx="50" cy="50" r="3" fill={c2} opacity="0.6" />
    </svg>
  );
}

function NegativeSpacePattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <line x1="18" y1="82" x2="82" y2="18" stroke={c2} strokeWidth="2.5" opacity="0.9" />
      <circle cx="50" cy="50" r="14" fill="none" stroke={c2} strokeWidth="1.8" opacity="0.75" />
      <circle cx="50" cy="50" r="4" fill={c2} opacity="0.5" />
    </svg>
  );
}

function GlitterDustPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <radialGradient id={`gd-${c2}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({ length: 30 }).map((_, i) => {
        const x = ((i * 37) % 97) + 1;
        const y = ((i * 53) % 97) + 1;
        const r = (i % 3 === 0) ? 1.5 : 0.8;
        return <circle key={i} cx={x} cy={y} r={r} fill="white" opacity={0.5 + (i % 5) * 0.1} />;
      })}
      <rect width="100" height="100" fill={`url(#gd-${c2})`} />
    </svg>
  );
}

function GlitterChunkyPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {Array.from({ length: 18 }).map((_, i) => {
        const x = ((i * 61) % 92) + 4;
        const y = ((i * 43) % 92) + 4;
        const size = 2 + (i % 4);
        return (
          <polygon
            key={i}
            points={`${x},${y - size} ${x + size},${y} ${x},${y + size} ${x - size},${y}`}
            fill="white"
            opacity={0.6 + (i % 4) * 0.1}
          />
        );
      })}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   NOUVEAUX MOTIFS ULTRA-CRÉATIFS
═══════════════════════════════════════════════════════════════════ */

function KintsugiCracksPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Fissures irrégulières remplies d'or
  const cracks = [
    "M 30 0 L 45 25 L 35 50 L 50 80 L 40 100",
    "M 60 0 L 55 30 L 70 60 L 65 100",
    "M 0 40 L 25 45 L 55 38 L 90 50",
    "M 45 25 L 70 20 L 85 40",
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {cracks.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={c2} strokeWidth="3" fill="none" opacity="0.9" strokeLinejoin="round" />
          <path d={d} stroke={c3} strokeWidth="1.2" fill="none" opacity="0.7" strokeLinejoin="round" />
        </g>
      ))}
      {[[45, 25], [55, 38], [35, 50], [70, 20]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" fill={c2} opacity="0.9" />
      ))}
    </svg>
  );
}

function IrisBloomPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Pétales d'iris déployées depuis le centre
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g transform="translate(50 60)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <ellipse
            key={deg}
            cx={0} cy={-22}
            rx={5} ry={18}
            fill={i % 2 === 0 ? c2 : c3}
            opacity={0.75}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="5" fill={c2} opacity="0.9" />
        <circle cx="0" cy="0" r="2" fill={c3} />
      </g>
      {/* Tiges */}
      <line x1="50" y1="60" x2="30" y2="100" stroke={c3} strokeWidth="1.2" opacity="0.5" />
      <line x1="50" y1="60" x2="55" y2="100" stroke={c3} strokeWidth="1.2" opacity="0.5" />
      {/* Feuilles */}
      <path d="M 38 90 Q 28 75 42 70" fill={c3} opacity="0.6" />
    </svg>
  );
}

function GlitchBarsPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Bandes horizontales décalées comme un écran glitché
  const bars = [
    { y: 5, h: 4, shift: 12, col: c2, op: 0.9 },
    { y: 20, h: 2, shift: -8, col: c3, op: 0.8 },
    { y: 32, h: 6, shift: 18, col: c2, op: 0.7 },
    { y: 48, h: 3, shift: -15, col: c3, op: 0.85 },
    { y: 60, h: 5, shift: 10, col: c2, op: 0.75 },
    { y: 72, h: 2, shift: -20, col: c3, op: 0.9 },
    { y: 82, h: 4, shift: 8, col: c2, op: 0.65 },
    { y: 92, h: 3, shift: -12, col: c3, op: 0.8 },
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {bars.map((b, i) => (
        <rect key={i} x={b.shift} y={b.y} width="100" height={b.h} fill={b.col} opacity={b.op} />
      ))}
      {/* Canal RVB décalé */}
      <rect x="-5" y="35" width="110" height="2" fill={c2} opacity="0.4" />
      <rect x="8" y="35" width="110" height="2" fill={c3} opacity="0.3" />
    </svg>
  );
}

function InkSplatPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Éclaboussure d'encre sumi-e
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="ink-blur">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>
      {/* Tache principale */}
      <ellipse cx="40" cy="45" rx="28" ry="20" fill={c2} opacity="0.85" />
      {/* Projections */}
      <ellipse cx="72" cy="30" rx="10" ry="6" fill={c2} opacity="0.6" transform="rotate(-20 72 30)" />
      <ellipse cx="25" cy="72" rx="8" ry="5" fill={c2} opacity="0.55" transform="rotate(15 25 72)" />
      <circle cx="80" cy="65" r="5" fill={c2} opacity="0.5" />
      <circle cx="15" cy="25" r="3" fill={c2} opacity="0.45" />
      {/* Gouttes */}
      {[[60, 78], [85, 45], [50, 82], [18, 55]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2 - i * 0.3} fill={c2} opacity={0.5 - i * 0.05} />
      ))}
      {/* Trait de pinceau */}
      <path d="M 5 80 Q 30 70 55 75 T 95 68" stroke={c2} strokeWidth="2.5" fill="none" opacity="0.7" />
    </svg>
  );
}

function BubbleGlassPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Bulles de verre translucides superposées
  const bubbles = [
    [30, 35, 18], [60, 55, 14], [20, 70, 10], [72, 25, 12], [50, 80, 8], [15, 45, 7],
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="glass-blur">
          <feGaussianBlur stdDeviation="1" />
        </filter>
      </defs>
      {bubbles.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={c2} opacity="0.12" stroke={c2} strokeWidth="0.8" />
          {/* Reflet */}
          <ellipse
            cx={cx - r * 0.3}
            cy={cy - r * 0.4}
            rx={r * 0.35}
            ry={r * 0.2}
            fill="white"
            opacity="0.5"
            transform={`rotate(-30 ${cx} ${cy})`}
          />
        </g>
      ))}
    </svg>
  );
}

function TarotSymbolsPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill="none" stroke={c2} strokeWidth="1" opacity="0.85">
        {/* Lune croissant */}
        <path d="M 25 25 A 12 12 0 1 1 25 49 A 8 8 0 1 0 25 25" />
        {/* Étoile à 6 branches */}
        <g transform="translate(72 30)">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line key={deg} x1="0" y1="0" x2={Math.cos((deg - 90) * Math.PI / 180) * 10} y2={Math.sin((deg - 90) * Math.PI / 180) * 10} stroke={c2} strokeWidth="0.8" />
          ))}
          <circle cx="0" cy="0" r="3" fill={c2} />
        </g>
        {/* Œil */}
        <ellipse cx="50" cy="65" rx="14" ry="8" />
        <circle cx="50" cy="65" r="4" fill={c2} opacity="0.5" />
        <circle cx="50" cy="65" r="2" fill={c2} />
        {/* Rayons du soleil */}
        <g transform="translate(25 80)">
          {[0, 45, 90, 135].map((deg) => (
            <line key={deg} x1="0" y1="0" x2={Math.cos(deg * Math.PI / 180) * 8} y2={Math.sin(deg * Math.PI / 180) * 8} stroke={c3} strokeWidth="0.7" />
          ))}
          <circle cx="0" cy="0" r="3" fill={c3} opacity="0.7" />
        </g>
      </g>
    </svg>
  );
}

function LaceFiligrePattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`lace-${c2}`} width="20" height="20" patternUnits="userSpaceOnUse">
          {/* Motif de dentelle : carré avec diagonales et points */}
          <rect x="0" y="0" width="20" height="20" fill="none" stroke={c2} strokeWidth="0.4" opacity="0.6" />
          <line x1="0" y1="0" x2="20" y2="20" stroke={c2} strokeWidth="0.3" opacity="0.4" />
          <line x1="20" y1="0" x2="0" y2="20" stroke={c2} strokeWidth="0.3" opacity="0.4" />
          <circle cx="10" cy="10" r="2.5" fill="none" stroke={c2} strokeWidth="0.5" opacity="0.7" />
          <circle cx="0" cy="0" r="1" fill={c2} opacity="0.6" />
          <circle cx="20" cy="0" r="1" fill={c2} opacity="0.6" />
          <circle cx="0" cy="20" r="1" fill={c2} opacity="0.6" />
          <circle cx="20" cy="20" r="1" fill={c2} opacity="0.6" />
          <circle cx="10" cy="0" r="0.7" fill={c2} opacity="0.5" />
          <circle cx="10" cy="20" r="0.7" fill={c2} opacity="0.5" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#lace-${c2})`} />
    </svg>
  );
}

function NebulaCloudPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="neb-blur">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <radialGradient id={`neb1-${c2}`} cx="35%" cy="40%" r="40%">
          <stop offset="0%" stopColor={c2} stopOpacity="0.8" />
          <stop offset="100%" stopColor={c2} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`neb2-${c3}`} cx="68%" cy="62%" r="35%">
          <stop offset="0%" stopColor={c3} stopOpacity="0.75" />
          <stop offset="100%" stopColor={c3} stopOpacity="0" />
        </radialGradient>
      </defs>
      <g filter="url(#neb-blur)">
        <rect width="100" height="100" fill={`url(#neb1-${c2})`} />
        <rect width="100" height="100" fill={`url(#neb2-${c3})`} />
      </g>
      {/* Étoiles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <circle
          key={i}
          cx={((i * 47 + 13) % 95) + 2}
          cy={((i * 71 + 7) % 95) + 2}
          r={(i % 3 === 0) ? 1.2 : 0.6}
          fill="white"
          opacity={0.5 + (i % 5) * 0.1}
        />
      ))}
    </svg>
  );
}

function AcidSwirlPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="acid-blur">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      <g filter="url(#acid-blur)">
        {/* Tourbillons superposés */}
        {[15, 30, 45, 60, 75].map((r, i) => (
          <ellipse
            key={i}
            cx="50" cy="50"
            rx={r * 0.9} ry={r * 0.6}
            fill="none"
            stroke={i % 2 === 0 ? c2 : c3}
            strokeWidth="4"
            opacity="0.7"
            transform={`rotate(${i * 35} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="6" fill={c2} opacity="0.9" />
    </svg>
  );
}

function OrigamiFoldsPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Triangles de pliage */}
      <polygon points="0,0 50,50 0,100" fill={c2} opacity="0.35" />
      <polygon points="0,0 50,50 100,0" fill={c3} opacity="0.3" />
      <polygon points="100,0 50,50 100,100" fill={c2} opacity="0.25" />
      <polygon points="0,100 50,50 100,100" fill={c3} opacity="0.2" />
      {/* Lignes de pli */}
      <line x1="0" y1="0" x2="50" y2="50" stroke={c2} strokeWidth="0.7" opacity="0.6" />
      <line x1="100" y1="0" x2="50" y2="50" stroke={c2} strokeWidth="0.7" opacity="0.6" />
      <line x1="0" y1="100" x2="50" y2="50" stroke={c2} strokeWidth="0.7" opacity="0.6" />
      <line x1="100" y1="100" x2="50" y2="50" stroke={c2} strokeWidth="0.7" opacity="0.6" />
      {/* Sous-plis */}
      <line x1="0" y1="50" x2="50" y2="50" stroke={c3} strokeWidth="0.5" opacity="0.5" />
      <line x1="50" y1="0" x2="50" y2="50" stroke={c3} strokeWidth="0.5" opacity="0.5" />
    </svg>
  );
}

function AuraRingsPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="aura-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#aura-glow)" transform="translate(50 55)">
        {[42, 34, 26, 18, 10].map((r, i) => (
          <circle
            key={i}
            cx="0" cy="0" r={r}
            fill="none"
            stroke={i % 2 === 0 ? c2 : c3}
            strokeWidth={2.5 - i * 0.3}
            opacity={0.5 + i * 0.08}
          />
        ))}
        <circle cx="0" cy="0" r="5" fill={c2} opacity="0.9" />
      </g>
    </svg>
  );
}

function MicroDotsPattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`mdots-${c2}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1" fill={c2} opacity="0.8" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#mdots-${c2})`} />
    </svg>
  );
}

function TornEdgePattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Effet déchiré — deux plans avec un bord irrégulier
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Plan inférieur */}
      <polygon
        points="0,100 0,55 8,52 15,58 23,50 30,56 38,48 46,54 54,46 62,53 70,45 78,52 85,44 92,51 100,43 100,100"
        fill={c2}
        opacity="0.85"
      />
      {/* Ombre du déchirement */}
      <polyline
        points="0,55 8,52 15,58 23,50 30,56 38,48 46,54 54,46 62,53 70,45 78,52 85,44 92,51 100,43"
        fill="none"
        stroke={c3}
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* Texture sur le plan du haut */}
      {[10, 25, 40, 55, 70, 85].map((x, i) => (
        <line key={i} x1={x} y1="0" x2={x + 5} y2="45" stroke={c2} strokeWidth="0.4" opacity="0.2" />
      ))}
    </svg>
  );
}

function BrushstrokePattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="brush-rough">
          <feTurbulence type="turbulence" baseFrequency="0.04" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
        </filter>
      </defs>
      <g filter="url(#brush-rough)">
        {/* Coups de pinceau larges */}
        <path d="M -5 45 Q 30 30 60 50 T 105 40" stroke={c2} strokeWidth="18" fill="none" opacity="0.65" strokeLinecap="round" />
        <path d="M -5 65 Q 25 55 55 70 T 105 60" stroke={c3} strokeWidth="12" fill="none" opacity="0.55" strokeLinecap="round" />
        <path d="M 20 15 Q 50 25 80 15" stroke={c2} strokeWidth="8" fill="none" opacity="0.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function TerrazzoChipsPattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  // Éclats de terrazzo aléatoires
  const chips = [
    { d: "M 15 20 L 28 18 L 30 28 L 20 30 Z", col: c2 },
    { d: "M 55 10 L 65 15 L 60 25 L 50 20 Z", col: c3 },
    { d: "M 78 30 L 88 35 L 83 48 L 73 42 Z", col: c2 },
    { d: "M 10 55 L 22 52 L 25 62 L 13 65 Z", col: c3 },
    { d: "M 42 45 L 55 48 L 50 58 L 38 55 Z", col: "white" },
    { d: "M 70 55 L 80 58 L 75 68 L 65 64 Z", col: c2 },
    { d: "M 25 75 L 35 72 L 38 82 L 28 85 Z", col: c3 },
    { d: "M 60 78 L 72 75 L 74 85 L 62 88 Z", col: c2 },
    { d: "M 85 72 L 95 70 L 97 80 L 87 82 Z", col: c3 },
    { d: "M 5 35 L 14 32 L 16 42 L 7 44 Z", col: "white" },
  ];
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {chips.map((chip, i) => (
        <path key={i} d={chip.d} fill={chip.col} opacity={chip.col === "white" ? 0.5 : 0.75} />
      ))}
    </svg>
  );
}

function KnitTexturePattern({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id={`knit-${c2}`} width="10" height="8" patternUnits="userSpaceOnUse">
          {/* Maille tricot : deux demi-ellipses décalées */}
          <path d="M 0 4 Q 2.5 0 5 4 Q 7.5 8 10 4" fill="none" stroke={c2} strokeWidth="1.2" opacity="0.75" />
          <path d="M -5 4 Q -2.5 0 0 4" fill="none" stroke={c2} strokeWidth="1.2" opacity="0.75" />
        </pattern>
        <pattern id={`knit2-${c2}`} width="10" height="8" patternUnits="userSpaceOnUse" y="4">
          <path d="M 5 4 Q 7.5 0 10 4 Q 12.5 8 15 4" fill="none" stroke={c2} strokeWidth="1.2" opacity="0.55" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#knit-${c2})`} />
      <rect width="100" height="100" fill={`url(#knit2-${c2})`} />
    </svg>
  );
}

function SurrealEyePattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Fond nuageux abstrait */}
      <ellipse cx="50" cy="75" rx="45" ry="20" fill={c3} opacity="0.3" />
      <ellipse cx="20" cy="60" rx="20" ry="12" fill={c3} opacity="0.2" />
      {/* Œil principal */}
      <g transform="translate(50 42)">
        {/* Paupières */}
        <path d="M -22 0 Q 0 -16 22 0 Q 0 16 -22 0 Z" fill={c2} opacity="0.95" />
        {/* Iris */}
        <circle cx="0" cy="0" r="10" fill={c3} opacity="0.9" />
        {/* Pupille */}
        <circle cx="0" cy="0" r="5" fill="#0a0a0a" opacity="0.95" />
        {/* Reflet */}
        <circle cx="-3" cy="-3" r="2" fill="white" opacity="0.8" />
        {/* Cils */}
        {[-20, -12, -4, 4, 12, 20].map((x, i) => {
          const yOuter = Math.abs(x) > 10 ? -10 : -14;
          const tipX = x + (x < 0 ? -3 : 3);
          return (
            <line key={i} x1={x} y1={yOuter} x2={tipX} y2={yOuter - 8}
              stroke={c2} strokeWidth="0.8" opacity="0.7" />
          );
        })}
      </g>
      {/* Petits éléments surréalistes */}
      <ellipse cx="20" cy="80" rx="8" ry="4" fill={c2} opacity="0.4" />
      <ellipse cx="75" cy="78" rx="6" ry="3" fill={c2} opacity="0.35" />
    </svg>
  );
}

function NeonOutlinePattern({ c1, c2, c3 }: { c1: string; c2: string; c3: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <filter id="neon-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#neon-glow)">
        {/* Formes géométriques en néon */}
        <rect x="15" y="15" width="70" height="70" rx="8"
          fill="none" stroke={c2} strokeWidth="1.5" opacity="0.9" />
        <rect x="28" y="28" width="44" height="44" rx="5"
          fill="none" stroke={c3} strokeWidth="1.2" opacity="0.8" />
        <line x1="15" y1="50" x2="85" y2="50" stroke={c2} strokeWidth="0.8" opacity="0.6" />
        <line x1="50" y1="15" x2="50" y2="85" stroke={c2} strokeWidth="0.8" opacity="0.6" />
        <circle cx="50" cy="50" r="8" fill="none" stroke={c3} strokeWidth="1" opacity="0.85" />
      </g>
    </svg>
  );
}
