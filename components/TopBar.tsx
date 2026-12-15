import { RotateCcw, Shapes, Undo2 } from "lucide-react";
import { PIECE_SETS, type PieceSetId } from "@/lib/pieces";

type Props = {
  pieceSet: PieceSetId;
  canUndo: boolean;
  onNewGame: () => void;
  onUndo: () => void;
  onTogglePieces: () => void;
};

const iconBtn =
  "inline-flex h-12 items-center gap-2 rounded-2xl bg-board px-4 font-body text-sm font-semibold text-white shadow-float transition " +
  "hover:-translate-y-0.5 active:translate-y-1 disabled:opacity-40 disabled:hover:translate-y-0 " +
  "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function TopBar({ pieceSet, canUndo, onNewGame, onUndo, onTogglePieces }: Props) {
  return (
    <header className="relative flex flex-col items-center gap-5 text-center">
      <span className="absolute -top-3 right-0 hidden rotate-3 rounded-md bg-note px-4 py-1 font-hand text-xl text-ink shadow-md sm:block">
        2 players, pass &amp; play!!
      </span>
      <h1 className="font-display text-[clamp(2.6rem,9vw,4.25rem)] leading-none tracking-wide text-white drop-shadow-[0_5px_0_rgba(38,40,106,0.35)]">
        TIC TAC TOE
      </h1>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className={iconBtn} onClick={onNewGame}>
          <RotateCcw aria-hidden className="h-5 w-5 text-piece-x" strokeWidth={2.75} />
          New Game
        </button>
        <button type="button" className={iconBtn} onClick={onUndo} disabled={!canUndo}>
          <Undo2 aria-hidden className="h-5 w-5 text-chip-yellow" strokeWidth={2.75} />
          Undo
        </button>
        <button
          type="button"
          className={iconBtn}
          onClick={onTogglePieces}
          aria-label={`Piece icons: ${PIECE_SETS[pieceSet].label}. Switch set`}
        >
          <Shapes aria-hidden className="h-5 w-5 text-piece-o" strokeWidth={2.75} />
          {PIECE_SETS[pieceSet].label}
        </button>
      </div>
    </header>
  );
}
