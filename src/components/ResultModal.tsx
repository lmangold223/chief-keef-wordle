import { Song } from "@/data/songs";

interface Props {
  solved: boolean;
  song: Song;
  guessCount: number;
  onClose: () => void;
}

export default function ResultModal({ solved, song, guessCount, onClose }: Props) {
  const emoji = guessCount === 1 ? "💀🔥" : solved ? "🎤" : "💀";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-700 bg-zinc-900 p-6 text-center shadow-2xl">
        <div className="mb-2 text-5xl">{emoji}</div>

        {solved ? (
          <>
            <h2 className="mb-1 text-2xl font-black uppercase tracking-widest text-green-400">
              Sosa!
            </h2>
            <p className="mb-4 text-zinc-300">
              Got it in{" "}
              <span className="font-bold text-white">
                {guessCount} {guessCount === 1 ? "guess" : "guesses"}
              </span>
            </p>
          </>
        ) : (
          <>
            <h2 className="mb-1 text-2xl font-black uppercase tracking-widest text-red-400">
              Gang Gang
            </h2>
            <p className="mb-4 text-zinc-300">No guesses left — better tomorrow</p>
          </>
        )}

        <div className="mb-5 rounded-xl bg-zinc-800 p-4">
          <p className="mb-1 text-xs uppercase tracking-widest text-zinc-500">Answer</p>
          <p className="text-lg font-bold text-white">{song.title}</p>
          <p className="text-sm text-zinc-400">
            {song.album} · {song.year}
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full rounded-lg bg-zinc-700 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}
