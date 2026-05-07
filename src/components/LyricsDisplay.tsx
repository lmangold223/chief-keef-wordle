interface Props {
  lyrics: string;
  guessCount: number;
  maxGuesses: number;
}

export default function LyricsDisplay({ lyrics, guessCount, maxGuesses }: Props) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-green-400">
          Daily Lyric — Guess the Song
        </span>
        <span className="font-mono text-xs text-zinc-500">
          {guessCount}/{maxGuesses}
        </span>
      </div>
      <blockquote className="border-l-4 border-green-500 pl-4 font-mono text-base leading-relaxed text-white italic whitespace-pre-line">
        {lyrics}
      </blockquote>
    </div>
  );
}
