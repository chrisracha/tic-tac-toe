"use client";

import { useCallback, useMemo, useState } from "react";
import { EMPTY_BOARD, getOutcome, placeMark, type Board } from "@/lib/game";

export type Score = { X: number; O: number; draws: number };

const EMPTY_SCORE: Score = { X: 0, O: 0, draws: 0 };

// Everything the screen needs about the current game, in one place.
// We keep every board we've been through (history) so Undo is just "drop the last one".
export function useTicTacToe() {
  const [history, setHistory] = useState<Board[]>([EMPTY_BOARD]);
  const [score, setScore] = useState<Score>(EMPTY_SCORE);

  const board = history[history.length - 1];
  const outcome = useMemo(() => getOutcome(board), [board]);

  const play = useCallback(
    (index: number) => {
      const next = placeMark(board, index);
      // Same board back means the move was ignored (taken tile, or the round is over).
      if (next === board) return;
      setHistory((h) => [...h, next]);

      const result = getOutcome(next);
      if (result.kind === "win") setScore((s) => ({ ...s, [result.winner]: s[result.winner] + 1 }));
      if (result.kind === "draw") setScore((s) => ({ ...s, draws: s.draws + 1 }));
    },
    [board],
  );

  const undo = useCallback(() => {
    // Once a round is over it's already on the scoreboard, so we don't let anyone undo out of it.
    if (outcome.kind !== "playing") return;
    setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));
  }, [outcome.kind]);

  const newGame = useCallback(() => setHistory([EMPTY_BOARD]), []);
  const resetScore = useCallback(() => setScore(EMPTY_SCORE), []);

  return {
    board,
    outcome,
    score,
    canUndo: history.length > 1 && outcome.kind === "playing",
    play,
    undo,
    newGame,
    resetScore,
  };
}
