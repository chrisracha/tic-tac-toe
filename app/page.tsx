"use client";

import { useState } from "react";
import Board from "@/components/Board";
import FloatingTiles from "@/components/FloatingTiles";
import Footer from "@/components/Footer";
import ScoreBar from "@/components/ScoreBar";
import TopBar from "@/components/TopBar";
import { useTicTacToe } from "@/hooks/useTicTacToe";
import { PIECE_SETS, nextPieceSet, type PieceSetId } from "@/lib/pieces";

// Same screen anatomy we use in ARAL: TopBar → Content → BottomBar → Footer.
// The page only wires things together; the rules live in lib/game.ts and the state in the hook.
export default function Home() {
  const game = useTicTacToe();
  const [pieceSet, setPieceSet] = useState<PieceSetId>("classic");
  const pieces = PIECE_SETS[pieceSet];

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-canvas bg-[linear-gradient(theme(colors.canvas.line)_1px,transparent_1px),linear-gradient(90deg,theme(colors.canvas.line)_1px,transparent_1px)] bg-[size:56px_56px]">
      <FloatingTiles />

      <main className="relative mx-auto flex max-w-3xl flex-col gap-10 px-4 pb-10 pt-12 sm:pt-16">
        <TopBar
          pieceSet={pieceSet}
          canUndo={game.canUndo}
          onNewGame={game.newGame}
          onUndo={game.undo}
          onTogglePieces={() => setPieceSet(nextPieceSet)}
        />

        <Board board={game.board} outcome={game.outcome} pieces={pieces} onPlay={game.play} />

        <ScoreBar score={game.score} onReset={game.resetScore} />
      </main>

      <Footer />
    </div>
  );
}
