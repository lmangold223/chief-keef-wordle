"use client";

import { useState } from "react";
import { Song, getAlbums, getSongsByAlbum } from "@/data/songs";

interface Props {
  selectedSong: Song | null;
  onSelect: (song: Song | null) => void;
  usedIds: Set<string>;
}

export default function SongSelector({ selectedSong, onSelect, usedIds }: Props) {
  const [selectedAlbum, setSelectedAlbum] = useState("");
  const albums = getAlbums();

  const handleAlbumChange = (album: string) => {
    setSelectedAlbum(album);
    onSelect(null);
  };

  const handleSongChange = (songId: string) => {
    if (!songId) {
      onSelect(null);
      return;
    }
    const song = getSongsByAlbum(selectedAlbum).find((s) => s.id === songId);
    onSelect(song ?? null);
  };

  const albumSongs = selectedAlbum ? getSongsByAlbum(selectedAlbum) : [];

  return (
    <div className="space-y-3">
      {/* Album picker */}
      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">
          Album
        </label>
        <select
          value={selectedAlbum}
          onChange={(e) => handleAlbumChange(e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white focus:border-green-500 focus:outline-none"
        >
          <option value="">Select an album…</option>
          {albums.map((a) => (
            <option key={a.name} value={a.name}>
              {a.name} ({a.year})
            </option>
          ))}
        </select>
      </div>

      {/* Song picker */}
      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">
          Song
        </label>
        <select
          value={selectedSong?.id ?? ""}
          onChange={(e) => handleSongChange(e.target.value)}
          disabled={!selectedAlbum}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white focus:border-green-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-40"
        >
          <option value="">Select a song…</option>
          {albumSongs.map((s) => (
            <option key={s.id} value={s.id} disabled={usedIds.has(s.id)}>
              {s.title} {usedIds.has(s.id) ? "✓" : ""}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
