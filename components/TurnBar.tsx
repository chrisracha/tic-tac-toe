import { LoaderCircle, Scale, Trophy, type LucideIcon } from "lucide-react";
import type { Outcome, Player } from "@/lib/game";
import type { PieceSet } from "@/lib/pieces";

type Props = { outcome: Outcome; pieces: PieceSet };

// One line that always answers "what's happening now?": whose turn, who won, or a draw.
// aria-live lets screen readers announce it after every move.
export default function TurnBar({ outcome, pieces }: Props) {
  let Lead: LucideIcon = LoaderCircle;
  let player: Player | null = null;
  let text = "";

  if (outcome.kind === "playing") {
    player = outcome.next;
    text = `${outcome.next}'s turn`;
  } else if (outcome.kind === "win") {
    Lead = Trophy;
    player = outcome.winner;
    text = `${outcome.winner} wins!`;
  } else {
    Lead = Scale;
    text = "It's a draw";
  }

  const Piece = player ? pieces.icons[player] : null;

  return (
    <p
      aria-live="polite"
      className="flex items-center justify-center gap-3 rounded-2xl bg-board px-5 py-4 font-display text-xl tracking-wide text-white shadow-float"
    >
      <Lead
        aria-hidden
        strokeWidth={3}
        className={`h-5 w-5 ${outcome.kind === "playing" ? "animate-spin [animation-duration:2.4s]" : "text-chip-yellow"}`}
      />
      {Piece && (
        <Piece aria-hidden strokeWidth={3.5} className={`h-5 w-5 ${player === "X" ? "text-piece-x" : "text-piece-o"}`} />
      )}
      <span className="uppercase">{text}</span>
    </p>
  );
}
