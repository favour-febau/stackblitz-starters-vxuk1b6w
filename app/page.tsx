"use client";

import { useEffect, useMemo, useState } from "react";
import { Song } from "@/types/song";
import { loadSongs, saveSongs } from "@/lib/storage";
import SongEditor from "@/components/SongEditor";
import SongViewer from "@/components/SongViewer";
import SongCard from "@/components/SongCard";



export default function Home() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [search, setSearch] = useState("");
  const [showEditor, setShowEditor] = useState(false);
  const [editingSong, setEditingSong] = useState<Song | null>(null);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);


  useEffect(() => {
    setSongs(loadSongs());
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
  
    saveSongs(songs);
  }, [songs, hasLoaded]);

  const selectedSong =
    songs.find((song) => song.id === selectedSongId) ?? null;

  const filteredSongs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return songs;

    return songs.filter((song) => {
      return (
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
      );
    });
  }, [songs, search]);

  function openAddEditor() {
    setEditingSong(null);
    setShowEditor(true);
  }

  function openEditEditor(song: Song) {
    setEditingSong(song);
    setShowEditor(true);
  }

  function closeEditor() {
    setShowEditor(false);
    setEditingSong(null);
  }

  function saveSong(song: Song) {
    setSongs((currentSongs) => {
      const alreadyExists = currentSongs.some(
        (currentSong) => currentSong.id === song.id,
      );

      if (alreadyExists) {
        return currentSongs.map((currentSong) =>
          currentSong.id === song.id ? song : currentSong,
        );
      }

      return [song, ...currentSongs];
    });

    closeEditor();
  }

  function saveTransposedVersion(
    songId: string,
    newKey: string,
    newChart: string,
  ) {
    setSongs((currentSongs) =>
      currentSongs.map((song) =>
        song.id === songId
          ? {
              ...song,
              key: newKey,
              chart: newChart,
              updatedAt: new Date().toISOString(),
            }
          : song,
      ),
    );
  }

  function deleteSong(id: string) {
    const song = songs.find((item) => item.id === id);

    if (!song) return;

    const confirmed = window.confirm(
      `Delete “${song.title}”? This cannot be undone.`,
    );

    if (!confirmed) return;

    setSongs((currentSongs) =>
      currentSongs.filter((item) => item.id !== id),
    );

    if (selectedSongId === id) {
      setSelectedSongId(null);
    }
  }

  if (selectedSong) {
    return (
      <>
        <SongViewer
  song={selectedSong}
  onBack={() => setSelectedSongId(null)}
  onEdit={() => openEditEditor(selectedSong)}
  onDelete={() => deleteSong(selectedSong.id)}
  onSaveTransposed={(newKey, newChart) =>
    saveTransposedVersion(selectedSong.id, newKey, newChart)
  }
/>

        {showEditor && (
          <SongEditor
            song={editingSong}
            onSave={saveSong}
            onClose={closeEditor}
          />
        )}
      </>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8">
          <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Your song library
          </p>

          <h1 className="text-4xl font-bold">🎵 ChordChart</h1>

          <p className="mt-2 text-slate-600">
            Save, search and organise your chord charts.
          </p>
        </header>

        <label className="sr-only" htmlFor="song-search">
          Search songs
        </label>

        <input
          id="song-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by song or artist..."
          className="mb-6 w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg shadow-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />

        {filteredSongs.length === 0 ? (
          <section className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mb-4 text-5xl">🎸</div>

            <h2 className="text-xl font-semibold">
              {songs.length === 0 ? "No songs yet" : "No songs found"}
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-slate-500">
              {songs.length === 0
                ? "Add your first song and paste in a chord chart."
                : "Try a different title or artist."}
            </p>

            {songs.length === 0 && (
              <button
                type="button"
                onClick={openAddEditor}
                className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Add your first song
              </button>
            )}
          </section>
        ) : (
          <section className="space-y-3">
            {filteredSongs.map((song) => (
  <SongCard
    key={song.id}
    song={song}
    onOpen={() => setSelectedSongId(song.id)}
    onEdit={() => openEditEditor(song)}
    onDelete={() => deleteSong(song.id)}
  />
))}
          </section>
        )}

        <button
          type="button"
          onClick={openAddEditor}
          aria-label="Add song"
          className="fixed bottom-6 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-3xl text-white shadow-xl transition hover:bg-blue-700 active:scale-95"
        >
          +
        </button>
      </div>

      {showEditor && (
        <SongEditor
          song={editingSong}
          onSave={saveSong}
          onClose={closeEditor}
        />
      )}
    </main>
  );
}
