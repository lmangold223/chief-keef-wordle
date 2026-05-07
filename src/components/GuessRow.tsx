import { GuessResult } from "@/lib/gameLogic";

interface CellProps {
  children: React.ReactNode;
  state: "correct" | "partial" | "wrong";
  small?: boolean;
}

function Cell({ children, state, small }: CellProps) {
  const bg = {
    correct: "bg-green-700 border-green-600 text-white",
    partial: "bg-yellow-600 border-yellow-500 text-white",
    wrong: "bg-zinc-800 border-zinc-700 text-zinc-300",
  }[state];

  return (
    <div
      className={`flex items-center justify-center rounded border px-2 py-2 text-center font-mono font-semibold leading-tight ${small ? "text-xs" : "text-sm"} ${bg}`}
    >
      {children}
    </div>
  );
}

interface Props {
  result: GuessResult;
}

export default function GuessRow({ result }: Props) {
  const songState = result.correctSong ? "correct" : "wrong";
  const albumState = result.correctAlbum ? "correct" : "wrong";
  const yearState = result.correctYear ? "correct" : result.yearDirection !== "correct" ? "partial" : "wrong";

  const yearLabel =
    result.yearDirection === "correct"
      ? String(result.song.year)
      : result.yearDirection === "higher"
      ? `${result.song.year} ↑`
      : `${result.song.year} ↓`;

  return (
    <div className="grid grid-cols-[1fr_auto_auto] gap-2">
      <Cell state={songState}>{result.song.title}</Cell>
      <Cell state={albumState} small>
        <span className="block max-w-[140px] truncate">{result.song.album}</span>
      </Cell>
      <Cell state={yearState} small>
        <span className="w-16 text-center">{yearLabel}</span>
      </Cell>
    </div>
  );
}
