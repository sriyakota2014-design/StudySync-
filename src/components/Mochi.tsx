import { cn } from "@/lib/utils";

export type MochiOutfit =
  | "default"
  | "scientist"
  | "artist"
  | "programmer"
  | "graduate"
  | "winter"
  | "spring";

type MochiProps = {
  outfit?: MochiOutfit;
  /** Shop item ids currently equipped (see src/lib/shop.ts). */
  items?: string[];
  className?: string;
  /** Slow idle float */
  floating?: boolean;
};

/**
 * Mochi — StudySync's original bunny mascot. Headphones + backpack.
 * Pure SVG, themed with design tokens.
 */
export function Mochi({ outfit = "default", items = [], className, floating = false }: MochiProps) {
  const has = (id: string) => items.includes(id);
  return (
    <svg
      viewBox="0 0 200 220"
      role="img"
      aria-label={`Mochi the bunny mascot${outfit === "default" ? "" : ` wearing a ${outfit} outfit`}`}
      className={cn("h-40 w-40", floating && "animate-float-slow", className)}
    >
      <defs>
        <linearGradient id="mochi-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.99 0.005 300)" />
          <stop offset="100%" stopColor="oklch(0.93 0.02 300)" />
        </linearGradient>
        <linearGradient id="mochi-pack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* soft ground shadow */}
      <ellipse cx="100" cy="204" rx="52" ry="9" fill="currentColor" opacity="0.12" />

      {/* backpack straps + pack */}
      <g className="text-primary">
        <rect x="42" y="120" width="116" height="62" rx="26" fill="url(#mochi-pack)" />
        <rect x="82" y="132" width="36" height="26" rx="10" fill="oklch(1 0 0 / 45%)" />
      </g>

      {/* ears */}
      <g fill="url(#mochi-fur)" stroke="oklch(0.29 0.005 285 / 12%)" strokeWidth="2">
        <ellipse cx="74" cy="40" rx="15" ry="38" transform="rotate(-10 74 40)" />
        <ellipse cx="126" cy="40" rx="15" ry="38" transform="rotate(10 126 40)" />
      </g>
      <g className="text-secondary" fill="currentColor" opacity="0.85">
        <ellipse cx="74" cy="42" rx="7" ry="26" transform="rotate(-10 74 42)" />
        <ellipse cx="126" cy="42" rx="7" ry="26" transform="rotate(10 126 42)" />
      </g>

      {/* body */}
      <ellipse
        cx="100"
        cy="150"
        rx="46"
        ry="42"
        fill="url(#mochi-fur)"
        stroke="oklch(0.29 0.005 285 / 10%)"
        strokeWidth="2"
      />
      {/* head */}
      <circle
        cx="100"
        cy="100"
        r="48"
        fill="url(#mochi-fur)"
        stroke="oklch(0.29 0.005 285 / 10%)"
        strokeWidth="2"
      />

      {/* cheeks */}
      <g className="text-secondary" fill="currentColor" opacity="0.9">
        <ellipse cx="72" cy="112" rx="10" ry="6.5" />
        <ellipse cx="128" cy="112" rx="10" ry="6.5" />
      </g>

      {/* eyes + nose + mouth */}
      <g fill="oklch(0.29 0.005 285)">
        <ellipse cx="84" cy="98" rx="5.2" ry="6.4" />
        <ellipse cx="116" cy="98" rx="5.2" ry="6.4" />
        <path d="M96 112 q4 4 8 0" stroke="oklch(0.29 0.005 285)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      <ellipse cx="100" cy="107" rx="4" ry="3" className="text-primary" fill="currentColor" />
      <circle cx="86" cy="95.5" r="1.7" fill="oklch(1 0 0)" />
      <circle cx="118" cy="95.5" r="1.7" fill="oklch(1 0 0)" />

      {/* headphones */}
      <g className="text-primary" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
        <path d="M56 96 q0 -46 44 -46 q44 0 44 46" />
      </g>
      <g className="text-primary" fill="currentColor">
        <rect x="42" y="88" width="22" height="34" rx="11" />
        <rect x="136" y="88" width="22" height="34" rx="11" />
      </g>

      {/* outfit accessories */}
      {outfit === "graduate" && (
        <g className="text-foreground" fill="currentColor">
          <path d="M60 44 L100 26 L140 44 L100 62 Z" />
          <rect x="86" y="52" width="28" height="9" rx="3" />
          <circle cx="138" cy="48" r="3.5" className="text-warning" fill="currentColor" />
        </g>
      )}
      {outfit === "scientist" && (
        <g>
          <rect x="58" y="126" width="84" height="52" rx="20" fill="oklch(0.99 0.003 285 / 92%)" />
          <path d="M74 130 v40" stroke="oklch(0.29 0.005 285 / 22%)" strokeWidth="2" />
          <circle cx="128" cy="150" r="7" className="text-accent" fill="currentColor" />
        </g>
      )}
      {outfit === "artist" && (
        <g>
          <ellipse cx="146" cy="150" rx="20" ry="16" className="text-warning" fill="currentColor" />
          <circle cx="140" cy="146" r="3.5" className="text-secondary" fill="currentColor" />
          <circle cx="151" cy="145" r="3.5" className="text-accent" fill="currentColor" />
          <circle cx="147" cy="156" r="3.5" className="text-success" fill="currentColor" />
        </g>
      )}
      {outfit === "programmer" && (
        <g>
          <rect x="66" y="138" width="68" height="40" rx="10" className="text-foreground" fill="currentColor" opacity="0.85" />
          <text x="100" y="164" textAnchor="middle" fontSize="18" fill="oklch(0.9 0.11 150)" fontFamily="monospace">
            {"</>"}
          </text>
        </g>
      )}
      {outfit === "winter" && (
        <g>
          <rect x="62" y="128" width="76" height="20" rx="10" className="text-accent" fill="currentColor" />
          <rect x="60" y="46" width="80" height="26" rx="13" className="text-secondary" fill="currentColor" />
        </g>
      )}
      {outfit === "spring" && (
        <g className="text-secondary" fill="currentColor">
          <circle cx="140" cy="58" r="7" />
          <circle cx="152" cy="66" r="7" />
          <circle cx="140" cy="74" r="7" />
          <circle cx="128" cy="66" r="7" />
          <circle cx="140" cy="66" r="5" className="text-warning" fill="currentColor" />
        </g>
      )}

      {/* shop items */}
      {has("cape_star") && (
        <g className="text-accent" fill="currentColor" opacity="0.9">
          <path d="M58 116 q42 34 84 0 q6 44 -42 62 q-48 -18 -42 -62 Z" />
          <circle cx="86" cy="150" r="3" fill="oklch(1 0 0 / 80%)" />
          <circle cx="112" cy="162" r="2.4" fill="oklch(1 0 0 / 80%)" />
        </g>
      )}
      {has("scarf_mint") && (
        <g className="text-success" fill="currentColor">
          <rect x="60" y="126" width="80" height="18" rx="9" />
          <rect x="122" y="138" width="16" height="30" rx="8" />
        </g>
      )}
      {has("glasses_round") && (
        <g className="text-foreground" fill="none" stroke="currentColor" strokeWidth="3.2">
          <circle cx="84" cy="98" r="12" />
          <circle cx="116" cy="98" r="12" />
          <path d="M96 98 h8" />
        </g>
      )}
      {has("boba_cup") && (
        <g>
          <path d="M148 142 h24 l-4 32 h-16 Z" fill="oklch(1 0 0 / 70%)" stroke="oklch(0.29 0.005 285 / 25%)" strokeWidth="2" />
          <rect x="146" y="136" width="28" height="7" rx="3.5" className="text-secondary" fill="currentColor" />
          <circle cx="155" cy="168" r="2.6" className="text-foreground" fill="currentColor" />
          <circle cx="163" cy="170" r="2.6" className="text-foreground" fill="currentColor" />
        </g>
      )}
      {has("hat_wizard") && (
        <g className="text-primary" fill="currentColor">
          <path d="M100 6 L132 58 H68 Z" />
          <rect x="58" y="56" width="84" height="10" rx="5" />
          <circle cx="112" cy="40" r="3" className="text-warning" fill="currentColor" />
        </g>
      )}
      {has("crown_gold") && (
        <g className="text-warning" fill="currentColor">
          <path d="M68 56 L68 30 L84 44 L100 24 L116 44 L132 30 L132 56 Z" />
          <circle cx="100" cy="38" r="3.5" className="text-secondary" fill="currentColor" />
        </g>
      )}

    </svg>
  );
}
