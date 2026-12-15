import { Circle, Heart, Star, X, type LucideIcon } from "lucide-react";
import type { Player } from "./game";

export type PieceSetId = "classic" | "cute";

export type PieceSet = {
  label: string;
  icons: Record<Player, LucideIcon>;
  // Stars and hearts look a bit empty as plain outlines, so we tint the inside.
  filled: boolean;
};

export const PIECE_SETS: Record<PieceSetId, PieceSet> = {
  classic: { label: "Classic X & O", icons: { X, O: Circle }, filled: false },
  cute: { label: "Stars & hearts", icons: { X: Star, O: Heart }, filled: true },
};

export function nextPieceSet(current: PieceSetId): PieceSetId {
  return current === "classic" ? "cute" : "classic";
}
