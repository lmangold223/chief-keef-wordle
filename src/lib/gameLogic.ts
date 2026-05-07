import { Song, songs } from "@/data/songs";

export interface GuessResult {
  song: Song;
  correctSong: boolean;
  correctAlbum: boolean;
  correctYear: boolean;
  yearDirection: "higher" | "lower" | "correct";
}

export interface StoredGameState {
  date: string;
  guesses: GuessResult[];
  solved: boolean;
}

export const MAX_GUESSES = 6;
export const STORAGE_KEY = "gloguessr-state-v1";

// Deterministic daily song: days since epoch % song count
export function getDailySong(): Song {
  const epoch = new Date("2025-01-01T00:00:00Z");
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const dayIndex = Math.floor((todayUtc - epoch.getTime()) / 86_400_000);
  return songs[Math.abs(dayIndex) % songs.length];
}

export function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function evaluateGuess(guess: Song, target: Song): GuessResult {
  return {
    song: guess,
    correctSong: guess.id === target.id,
    correctAlbum: guess.album === target.album,
    correctYear: guess.year === target.year,
    yearDirection:
      guess.year === target.year
        ? "correct"
        : guess.year < target.year
        ? "higher"
        : "lower",
  };
}

export function loadStoredState(): StoredGameState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const state: StoredGameState = JSON.parse(raw);
    if (state.date !== getTodayKey()) return null;
    return state;
  } catch {
    return null;
  }
}

export function saveState(state: StoredGameState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
