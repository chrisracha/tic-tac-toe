import type { Score } from "@/hooks/useTicTacToe";

type Props = { score: Score; onReset: () => void };

// The scoreboard lives across rounds; New Game clears the board but keeps these counts.
export default function ScoreBar({ score, onReset }: Props) {
  const chips = [
    { label: "X wins", value: score.X, tone: "bg-chip-cyan" },
    { label: "Draws", value: score.draws, tone: "bg-chip-yellow" },
    { label: "O wins", value: score.O, tone: "bg-chip-pink" },
  ];

  return (
    <section aria-label="Scoreboard" className="flex flex-col items-center gap-3">
      <ul className="flex flex-wrap justify-center gap-3">
        {chips.map((c) => (
          <li key={c.label} className={`${c.tone} rounded-full px-5 py-2 font-body text-base font-semibold text-ink`}>
            {c.label} <span className="ml-1 font-display text-lg tabular-nums">{c.value}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full px-3 py-1 font-body text-sm font-medium text-ink underline decoration-2 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        Reset score
      </button>
    </section>
  );
}
