import type { Cell } from "@/lib/game";
import type { PieceSet } from "@/lib/pieces";

type Props = {
  index: number;
  cell: Cell;
  pieces: PieceSet;
  isWinning: boolean;
  disabled: boolean;
  onPlay: (index: number) => void;
};

export default function Tile({ index, cell, pieces, isWinning, disabled, onPlay }: Props) {
  const Icon = cell ? pieces.icons[cell] : null;
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;
  const color = cell === "X" ? "text-piece-x" : "text-piece-o";
  const fill = pieces.filled ? (cell === "X" ? "fill-piece-x/30" : "fill-piece-o/30") : "";

  return (
    <button
      type="button"
      onClick={() => onPlay(index)}
      disabled={disabled}
      // Screen readers get the position and what's on it, since the big numbers are decoration only.
      aria-label={`Row ${row}, column ${col}: ${cell ?? "empty"}`}
      className={[
        "relative grid aspect-square place-items-center rounded-2xl shadow-tile transition",
        "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-piece-x",
        isWinning ? "bg-tile-win" : "bg-tile",
        disabled ? "cursor-default" : "cursor-pointer hover:-translate-y-0.5 active:translate-y-1 active:shadow-tile-press",
      ].join(" ")}
    >
      {Icon ? (
        <Icon aria-hidden strokeWidth={3.25} className={`h-3/5 w-3/5 animate-pop motion-reduce:animate-none ${color} ${fill}`} />
      ) : (
        // Empty tiles show their number (1–9), like the reference board.
        <span aria-hidden className="font-display text-[clamp(1.6rem,7vw,2.6rem)] text-tile-num">
          {index + 1}
        </span>
      )}
    </button>
  );
}
