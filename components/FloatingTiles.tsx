import { Heart, Sparkles, Sprout, Star, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";

// The tilted icon tiles floating around the board. They're just for fun, so they're hidden
// from screen readers and only show on wider screens where there's room for them.
const TILES: { Icon: LucideIcon; pos: string; rot: string; color: string; delay: string }[] = [
  { Icon: Sparkles, pos: "left-[2%] top-[22%]", rot: "-14deg", color: "text-piece-x", delay: "0s" },
  { Icon: Sprout, pos: "right-[4%] top-[30%]", rot: "12deg", color: "text-[#c9f27a]", delay: "1.2s" },
  { Icon: Star, pos: "left-[6%] bottom-[18%]", rot: "10deg", color: "text-chip-yellow", delay: "2.1s" },
  { Icon: Heart, pos: "right-[2%] bottom-[12%]", rot: "-12deg", color: "text-piece-o", delay: "0.6s" },
];

export default function FloatingTiles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
      {TILES.map(({ Icon, pos, rot, color, delay }) => (
        <span
          key={pos}
          // The rotation is set twice on purpose: --r feeds the bob animation, and transform keeps the
          // tile tilted when someone has reduced motion turned on and the animation is off.
          style={{ "--r": rot, transform: `rotate(${rot})`, animationDelay: delay } as CSSProperties}
          className={`absolute ${pos} grid h-24 w-24 animate-bob place-items-center rounded-3xl bg-tile shadow-float motion-reduce:animate-none lg:h-28 lg:w-28`}
        >
          <Icon className={`h-12 w-12 ${color}`} strokeWidth={2.5} />
        </span>
      ))}
    </div>
  );
}
