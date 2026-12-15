import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Home from "./page";

// These walk through the game the way a person would, clicking real buttons.
// They cover the three things SUpost checks: turns, a win/draw message, and New Game.

function tile(row: number, col: number) {
  return screen.getByRole("button", { name: new RegExp(`^Row ${row}, column ${col}:`) });
}

async function clickTiles(user: ReturnType<typeof userEvent.setup>, cells: [number, number][]) {
  for (const [r, c] of cells) await user.click(tile(r, c));
}

describe("playing a round", () => {
  it("takes turns, starting with X", async () => {
    const user = userEvent.setup();
    render(<Home />);

    expect(screen.getByText("X's turn")).toBeInTheDocument();
    await user.click(tile(1, 1));
    expect(tile(1, 1)).toHaveAccessibleName("Row 1, column 1: X");
    expect(screen.getByText("O's turn")).toBeInTheDocument();
  });

  it("announces the winner, locks the board and adds to the score", async () => {
    const user = userEvent.setup();
    render(<Home />);

    // X takes the top row while O plays the middle.
    await clickTiles(user, [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3]]);

    expect(screen.getByText("X wins!")).toBeInTheDocument();
    expect(tile(3, 3)).toBeDisabled();
    const scoreboard = screen.getByRole("region", { name: "Scoreboard" });
    expect(within(scoreboard).getByText("X wins").textContent).toContain("1");
  });

  it("calls a draw when the board fills up with no line", async () => {
    const user = userEvent.setup();
    render(<Home />);

    // Ends as: X O X / X O O / O X X
    await clickTiles(user, [[1, 1], [1, 2], [1, 3], [2, 2], [2, 1], [2, 3], [3, 2], [3, 1], [3, 3]]);

    expect(screen.getByText("It's a draw")).toBeInTheDocument();
  });

  it("starts over with New Game but keeps the score", async () => {
    const user = userEvent.setup();
    render(<Home />);

    await clickTiles(user, [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3]]);
    await user.click(screen.getByRole("button", { name: /new game/i }));

    expect(screen.getByText("X's turn")).toBeInTheDocument();
    expect(tile(1, 1)).toHaveAccessibleName("Row 1, column 1: empty");
    expect(within(screen.getByRole("region", { name: "Scoreboard" })).getByText("X wins").textContent).toContain("1");
  });

  it("undoes the last move", async () => {
    const user = userEvent.setup();
    render(<Home />);

    await user.click(tile(2, 2));
    await user.click(screen.getByRole("button", { name: /undo/i }));

    expect(tile(2, 2)).toHaveAccessibleName("Row 2, column 2: empty");
    expect(screen.getByText("X's turn")).toBeInTheDocument();
  });
});
