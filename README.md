# Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with React and Next.js, styled like a chunky toy board.

## What it does
- Two players take turns placing X and O on a 3×3 board
- Shows who won (and highlights the line) or calls a draw
- **New Game** starts a fresh round; **Undo** takes back the last move
- Scoreboard counts X wins, O wins and draws across rounds
- Swap the pieces from classic X & O to stars & hearts

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
```

## Checks before pushing
```bash
npm run check      # type-check + lint + tests
npm run build      # production build (this is what Vercel runs)
```

## How the code is laid out
- `lib/game.ts` holds the rules as plain functions (no React), tested in `lib/game.test.ts`
- `hooks/useTicTacToe.ts` keeps the game state: board history, score, and the actions
- `components/` are small presentational pieces: TopBar → Board (with TurnBar) → ScoreBar → Footer
- `app/page.test.tsx` plays full rounds the way a person would: turns, a win, a draw, New Game and Undo
- Colours live as semantic tokens in `tailwind.config.ts` (`board`, `tile`, `piece.x`, …), not as raw hex in components

Icons are from [Lucide](https://lucide.dev); fonts (Lilita One, Fredoka, Caveat) are bundled with Fontsource.
