'use client';

import { useState } from 'react';
import { transposeChart, transposeNote } from '@/lib/transpose';
import { Song } from '@/types/song';
import TransposeControls from "@/components/TransposeControls";

interface SongViewerProps {
  song: Song;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onSaveTransposed: (newKey: string, newChart: string) => void;
}

export default function SongViewer({
  song,
  onBack,
  onEdit,
  onDelete,
  onSaveTransposed,
}: SongViewerProps) {
  const [transposeAmount, setTransposeAmount] = useState(0);

  const displayedKey = transposeNote(song.key, transposeAmount);
  const displayedChart = transposeChart(song.chart, transposeAmount);

  function transposeDown() {
    setTransposeAmount((currentAmount) => currentAmount - 1);
  }

  function transposeUp() {
    setTransposeAmount((currentAmount) => currentAmount + 1);
  }

  function resetTranspose() {
    setTransposeAmount(0);
  }

  function saveCurrentTransposition() {
    if (transposeAmount === 0) {
      return;
    }

    const confirmed = window.confirm(
      `Save this version permanently in the key of ${displayedKey}?`
    );

    if (!confirmed) {
      return;
    }

    onSaveTransposed(displayedKey, displayedChart);
    setTransposeAmount(0);
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl bg-white px-4 py-3 font-semibold shadow-sm"
          >
            ← Library
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onEdit}
              className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={onDelete}
              className="rounded-xl px-4 py-3 font-semibold text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        </div>

        <article className="rounded-3xl bg-white p-5 shadow-sm sm:p-8">
          <header className="border-b border-slate-200 pb-6">
            <h1 className="text-3xl font-bold">{song.title}</h1>

            <p className="mt-1 text-lg text-slate-500">
              {song.artist || 'Unknown artist'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
                Key {displayedKey}
              </span>

              {song.capo > 0 && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
                  Capo {song.capo}
                </span>
              )}
            </div>

            <TransposeControls
  transposeAmount={transposeAmount}
  onTransposeDown={transposeDown}
  onTransposeUp={transposeUp}
  onReset={resetTranspose}
  onSave={saveCurrentTransposition}
/>
          </header>

          <pre className="mt-6 overflow-x-auto whitespace-pre font-mono text-base leading-7">
            {displayedChart}
          </pre>
        </article>
      </div>
    </main>
  );
}
