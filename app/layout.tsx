import type { Metadata, Viewport } from "next";
// Fonts are bundled with the app (no Google Fonts request), so the game looks the same offline.
import "@fontsource/lilita-one/400.css";
import "@fontsource-variable/fredoka";
import "@fontsource/caveat/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tic-Tac-Toe",
  description:
    "A two-player Tic-Tac-Toe game with a chunky toy-board look. Take turns placing X and O on a 3×3 board, swap to stars and hearts, and keep score across rounds.",
  // A short plain-language summary the Claude artifact gallery uses for search.
  other: {
    "claude:search":
      "A two-player Tic-Tac-Toe game styled like a chunky toy board on a periwinkle grid. Players take turns tapping numbered tiles, see who wins or if it's a draw, undo moves, start a new game and keep a running score. Pieces can switch from X and O to stars and hearts. Also known as noughts and crosses.",
  },
};

export const viewport: Viewport = { themeColor: "#8e98f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body text-ink antialiased">{children}</body>
    </html>
  );
}
