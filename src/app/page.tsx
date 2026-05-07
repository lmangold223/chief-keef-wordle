import GameBoard from "@/components/GameBoard";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080808]">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-[#080808]/95 backdrop-blur sticky top-0 z-40">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-widest text-white">
              Gloguessr
            </h1>
            <p className="text-xs text-zinc-500">Daily Chief Keef Lyrics Game</p>
          </div>
          <span className="font-mono text-sm font-bold text-green-400">GBE 300</span>
        </div>
      </header>

      {/* How to play banner */}
      <div className="border-b border-zinc-800/60 bg-zinc-900/40 px-4 py-2 text-center text-xs text-zinc-500">
        Read the lyrics · Pick the album · Pick the song · 6 guesses
      </div>

      {/* Game */}
      <main className="pt-6">
        <GameBoard />
      </main>
    </div>
  );
}
