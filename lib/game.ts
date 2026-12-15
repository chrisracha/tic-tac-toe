// The rules of the game, with no React in sight.
// Keeping them plain functions means we can test every case in lib/game.test.ts
// without rendering anything, the same way we keep logic out of components in ARAL.

export type Player = "X" | "O";
export type Cell = Player | null;
export type Board = Cell[];

export const EMPTY_BOARD: Board = Array(9).fill(null);

const LINES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

export type Outcome =
  | { kind: "playing"; next: Player }
  | { kind: "win"; winner: Player; line: readonly number[] }
  | { kind: "draw" };

// X always opens, so whoever moves next just depends on how many marks are down.
export function nextPlayer(board: Board): Player {
  const filled = board.filter(Boolean).length;
  return filled % 2 === 0 ? "X" : "O";
}

// Check for a winner first: a full board can still have a winning line on the last move,
// and that should count as a win, not a draw.
export function getOutcome(board: Board): Outcome {
  for (const line of LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark && mark === board[b] && mark === board[c]) {
      return { kind: "win", winner: mark, line };
    }
  }
  if (board.every(Boolean)) return { kind: "draw" };
  return { kind: "playing", next: nextPlayer(board) };
}

// Returns a new board instead of changing the old one, which is what lets Undo work.
// If the move isn't allowed (tile taken or game over), we hand back the same board untouched.
export function placeMark(board: Board, index: number): Board {
  if (board[index] || getOutcome(board).kind !== "playing") return board;
  const next = board.slice();
  next[index] = nextPlayer(board);
  return next;
}
