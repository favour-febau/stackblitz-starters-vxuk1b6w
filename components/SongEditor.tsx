"use client";

import { FormEvent, useState } from "react";
import { Song } from "@/types/song";

const musicalKeys = [
  "C",
  "C#",
  "Db",
  "D",
  "D#",
  "Eb",
  "E",
  "F",
  "F#",
  "Gb",
  "G",
  "G#",
  "Ab",
  "A",
  "A#",
  "Bb",
  "B",
];

interface SongEditorProps {
  song: Song | null;
  onSave: (song: Song) => void;
  onClose: () => void;
}

export default function SongEditor({
  song,
  onSave,
  onClose,
}: SongEditorProps) {
  const [title, setTitle] = useState(song?.title ?? "");
  const [artist, setArtist] = useState(song?.artist ?? "");
  const [songKey, setSongKey] = useState(song?.key ?? "C");
  const [capo, setCapo] = useState(song?.capo ?? 0);
  const [chart, setChart] = useState(song?.chart ?? "");

  const isEditing = song !== null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanChart = chart.trim();

    if (!cleanTitle || !cleanChart) {
      window.alert("Please enter a title and chord chart.");
      return;
    }

    const now = new Date().toISOString();

    onSave({
      id: song?.id ?? crypto.randomUUID(),
      title: cleanTitle,
      artist: artist.trim(),
      key: songKey,
      capo,
      chart: cleanChart,
      createdAt: song?.createdAt ?? now,
      updatedAt: now,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-6">
      <div className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">
              {isEditing ? "Edit song" : "Add song"}
            </h2>

            <p className="text-sm text-slate-500">
              {isEditing
                ? "Update the song information or chord chart."
                : "Paste your own chord chart below."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="rounded-full bg-slate-100 px-4 py-2 text-xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-semibold"
            >
              Song title
            </label>

            <input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Amazing Grace"
              autoFocus
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="artist"
              className="mb-2 block text-sm font-semibold"
            >
              Artist
            </label>

            <input
              id="artist"
              value={artist}
              onChange={(event) => setArtist(event.target.value)}
              placeholder="Traditional"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="key"
                className="mb-2 block text-sm font-semibold"
              >
                Key
              </label>

              <select
                id="key"
                value={songKey}
                onChange={(event) => setSongKey(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
              >
                {musicalKeys.map((key) => (
                  <option key={key} value={key}>
                    {key}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="capo"
                className="mb-2 block text-sm font-semibold"
              >
                Capo
              </label>

              <select
                id="capo"
                value={capo}
                onChange={(event) => setCapo(Number(event.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
              >
                {Array.from({ length: 13 }, (_, number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="chart"
              className="mb-2 block text-sm font-semibold"
            >
              Chord chart
            </label>

            <textarea
              id="chart"
              value={chart}
              onChange={(event) => setChart(event.target.value)}
              placeholder={`[Verse 1]

      G
Amazing grace
      C
How sweet the sound`}
              rows={14}
              spellCheck={false}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-sm leading-6 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-5 py-3 font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              {isEditing ? "Save changes" : "Save song"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}