import {
  Cloud,
  Sparkles,
  Star,
  Flower2,
  BookOpen,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Deco = {
  Icon: LucideIcon;
  className: string;
  size: number;
};

const DECOS: Deco[] = [
  { Icon: Cloud, className: "left-[4%] top-[12%] text-accent animate-drift", size: 62 },
  { Icon: Cloud, className: "right-[7%] top-[26%] text-secondary animate-float-slower", size: 48 },
  { Icon: Star, className: "left-[18%] top-[38%] text-warning animate-twinkle", size: 22 },
  { Icon: Sparkles, className: "right-[16%] top-[10%] text-primary animate-twinkle", size: 26 },
  { Icon: Flower2, className: "left-[8%] bottom-[14%] text-secondary animate-float-slow", size: 34 },
  { Icon: BookOpen, className: "right-[10%] bottom-[18%] text-primary animate-float-slower", size: 30 },
  { Icon: Pencil, className: "left-[46%] top-[6%] text-warning animate-float-slow", size: 24 },
  { Icon: Star, className: "right-[38%] bottom-[8%] text-accent animate-twinkle", size: 18 },
];

/** Lightweight, slowly animated decorative layer. Purely presentational. */
export function Decorations({ className, dense = false }: { className?: string; dense?: boolean }) {
  const items = dense ? DECOS : DECOS.slice(0, 5);
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {items.map(({ Icon, className: pos, size }, i) => (
        <Icon
          key={i}
          size={size}
          strokeWidth={1.5}
          className={cn("absolute opacity-60", pos)}
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}
    </div>
  );
}
