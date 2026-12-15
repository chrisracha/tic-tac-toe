import type { Board as BoardState, Outcome } from "@/lib/game";
import type { PieceSet } from "@/lib/pieces";
import Tile from "./Tile";
import TurnBar from "./TurnBar";

type Props = {
  board: BoardState;
  outcome: Outcome;
  pieces: PieceSet;
  onPlay: (index: number) => void;
};

// Little dots where the grid lines cross. Purely decorative, but they make the board feel like a toy.
const DOTS = [
  { left: "33.4%", top: "33.4%" },
  { left: "66.6%", top: "33.4%" },
  { left: "33.4%", top: "66.6%" },
  { left: "66.6%", top: "66.6%" },
];

export default function Board({ board, outcome, pieces, onPlay }: Props) {
  const winLine = outcome.kind === "win" ? outcome.line : [];
  const over = outcome.kind !== "playing";

  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div className="rounded-[2rem] bg-board px-4 pb-6 pt-8 shadow-board sm:px-6">
        {/* The pill on top is the "hanger", so the board looks like it's hanging on a stand. */}
        <span aria-hidden className="absolute left-1/2 top-3 h-3 w-24 -translate-x-1/2 rounded-full bg-canvas/70" />

        <div className="relative grid grid-cols-3 gap-3 sm:gap-4" role="group" aria-label="Tic-Tac-Toe board">
          {board.map((cell, i) => (
            <Tile
              key={i}
              index={i}
              cell={cell}
              pieces={pieces}
              isWinning={winLine.includes(i)}
              disabled={Boolean(cell) || over}
              onPlay={onPlay}
            />
          ))}
          {DOTS.map((d) => (
            <span
              key={`${d.left}-${d.top}`}
              aria-hidden
              className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-dot"
              style={d}
            />
          ))}
        </div>
      </div>

      {/* Two legs connect the board to the turn bar below it. */}
      <div aria-hidden className="mx-auto flex w-[78%] justify-between px-6">
        <span className="h-5 w-2 rounded-b bg-board-deep" />
        <span className="h-5 w-2 rounded-b bg-board-deep" />
      </div>
      <TurnBar outcome={outcome} pieces={pieces} />
    </div>
  );
}
