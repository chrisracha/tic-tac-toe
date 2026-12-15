import { describe, expect, it } from "vitest";
import { EMPTY_BOARD, getOutcome, nextPlayer, placeMark, type Board } from "./game";

// Tiny helper so tests can draw boards the way you'd sketch them on paper:
// "XO-" means X in the first tile, O in the second, the third empty.
function board(rows: string): Board {
  return rows
    .replace(/\s/g, "")
    .split("")
    .map((c) => (c === "X" || c === "O" ? c : null));
}

// Plays a list of tile indexes in order, starting from an empty board.
function playAll(moves: number[]): Board {
  return moves.reduce((b, i) => placeMark(b, i), EMPTY_BOARD);
}

describe("whose turn it is", () => {
  it("lets X go first", () => {
    expect(nextPlayer(EMPTY_BOARD)).toBe("X");
  });

  it("alternates between X and O", () => {
    expect(nextPlayer(playAll([4]))).toBe("O");
    expect(nextPlayer(playAll([4, 0]))).toBe("X");
  });
});

describe("placing a mark", () => {
  it("puts the current player's mark on an empty tile", () => {
    expect(placeMark(EMPTY_BOARD, 4)[4]).toBe("X");
  });

  it("never changes the board it was given (that's what makes Undo safe)", () => {
    const before = EMPTY_BOARD.slice();
    placeMark(EMPTY_BOARD, 0);
    expect(EMPTY_BOARD).toEqual(before);
  });

  it("ignores a tile that's already taken", () => {
    const b = playAll([0]);
    expect(placeMark(b, 0)).toBe(b);
  });

  it("ignores moves once someone has won", () => {
    const won = board("XXX OO- ---");
    expect(placeMark(won, 8)).toBe(won);
  });
});

describe("working out who won", () => {
  it("keeps playing on an empty board", () => {
    expect(getOutcome(EMPTY_BOARD)).toEqual({ kind: "playing", next: "X" });
  });

  it.each([
    ["top row", "XXX OO- ---", [0, 1, 2]],
    ["middle column", "OX- -X- OX-", [1, 4, 7]],
    ["diagonal", "X-O -XO --X", [0, 4, 8]],
    ["anti-diagonal", "XXO -O- OX-", [2, 4, 6]],
  ])("spots a win on the %s", (_name, rows, line) => {
    const outcome = getOutcome(board(rows));
    expect(outcome.kind).toBe("win");
    if (outcome.kind === "win") expect(outcome.line).toEqual(line);
  });

  it("calls a full board with no line a draw", () => {
    expect(getOutcome(board("XOX XOO OXX"))).toEqual({ kind: "draw" });
  });

  it("counts a win on the very last tile as a win, not a draw", () => {
    const outcome = getOutcome(board("XOX OXO OXX"));
    expect(outcome).toMatchObject({ kind: "win", winner: "X" });
  });
});
