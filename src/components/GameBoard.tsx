"use client";

import { useEffect, useState } from "react";
import {
  GuessResult,
  MAX_GUESSES,
  StoredGameState,
  evaluateGuess,
  getDailySong,
  getTodayKey,
  loadStoredState,
  saveState,
} from "@/lib/gameLogic";
import { Song } from "@/data/songs";
import GuessRow from "./GuessRow";
import LyricsDisplay from "./LyricsDisplay";
import ResultModal from "./ResultModal";
import SongSelector from "./SongSelector";

const EMPTY_ROW_COUNT = Array.from({ length: MAX_GUESSES });

export default function GameBoard() {
  const [dailySong, setDailySong] = useState<Song | null>(null);
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [solved, setSolved] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const song = getDailySong();
    setDailySong(song);

    const stored = loadStoredState();
    if (stored) {
      setGuesses(stored.guesses);
      setSolved(stored.solved);
      if (stored.solved || stored.guesses.length >= MAX_GUESSES) {
        setShowModal(true);
      }
    }
  }, []);

  const usedIds = new Set(guesses.map((g) => g.song.id));
  const isGameOver = solved || guesses.length >= MAX_GUESSES;
  const emptySlots = Math.max(0, MAX_GUESSES - guesses.length);

  const handleGuess = () => {
    if (!selectedSong || !dailySong || isGameOver) return;

    const result = evaluateGuess(selectedSong, dailySong);
    const newGuesses = [...guesses, result];
    const nowSolved = result.correctSong;

    setGuesses(newGuesses);
    if (nowSolved) setSolved(true);
    setSelectedSong(null);

    const state: StoredGameState = {
      date: getTodayKey(),
      guesses: newGuesses,
      solved: nowSolved,
    };
    saveState(state);

    if (nowSolved || newGuesses.length >= MAX_GUESSES) {
      setTimeout(() => setShowModal(true), 600);
    }
  };

  if (!mounted || !dailySong) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="font-mono text-zinc-500 animate-pulse">Loading…</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pb-16">
      {/* Lyrics clue */}
      <LyricsDisplay
        lyrics={dailySong.lyrics}
        guessCount={guesses.length}
        maxGuesses={MAX_GUESSES}
      />

      {/* Column headers */}
      <div className="mt-5 grid grid-cols-[1fr_auto_auto] gap-2 px-1">
        <span className="text-xs uppercase tracking-widest text-zinc-500">Song</span>
        <span className="w-36 text-center text-xs uppercase tracking-widest text-zinc-500">Album</span>
        <span className="w-20 text-center text-xs uppercase tracking-widest text-zinc-500">Year</span>
      </div>

      {/* Guess history */}
      <div className="mt-1 space-y-2">
        {guesses.map((g, i) => (
          <GuessRow key={i} result={g} />
        ))}
        {/* Empty placeholder rows */}
        {Array.from({ length: emptySlots }).map((_, i) => (
          <div
            key={`empty-${i}`}
            className="grid grid-cols-[1fr_auto_auto] gap-2 opacity-30"
          >
            <div className="h-10 rounded border border-dashed border-zinc-700" />
            <div className="h-10 w-36 rounded border border-dashed border-zinc-700" />
            <div className="h-10 w-20 rounded border border-dashed border-zinc-700" />
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-zinc-500">
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm bg-green-700" /> Correct
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm bg-yellow-600" /> Year close (↑/↓ = direction)
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-3 w-3 rounded-sm bg-zinc-700" /> Wrong
        </span>
      </div>

      {/* Selector + submit */}
      {!isGameOver && (
        <div className="mt-6">
          <SongSelector
            selectedSong={selectedSong}
            onSelect={setSelectedSong}
            usedIds={usedIds}
          />
          <button
            onClick={handleGuess}
            disabled={!selectedSong}
            className="mt-4 w-full rounded-lg bg-green-600 py-3 font-black uppercase tracking-widest text-white transition-colors hover:bg-green-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-600"
          >
            Guess
          </button>
        </div>
      )}

      {isGameOver && !showModal && (
        <button
          onClick={() => setShowModal(true)}
          className="mt-6 w-full rounded-lg border border-zinc-700 py-3 text-sm text-zinc-400 hover:text-white"
        >
          Show Result
        </button>
      )}

      {showModal && (
        <ResultModal
          solved={solved}
          song={dailySong}
          guessCount={guesses.length}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
