import { Song } from "@/types/song";

interface SongCardProps {
  song: Song;
  onOpen: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function SongCard({
  song,
  onOpen,
  onEdit,
  onDelete,
}: SongCardProps) {
  return (
    <article className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
      <button
        type="button"
        onClick={onOpen}
        className="min-w-0 flex-1 text-left"
      >
        <h2 className="truncate text-lg font-semibold">{song.title}</h2>

        <p className="truncate text-sm text-slate-500">
          {song.artist || "Unknown artist"}
        </p>

        <p className="mt-2 text-sm font-medium text-blue-700">
          Key {song.key}
          {song.capo > 0 ? ` · Capo ${song.capo}` : ""}
        </p>
      </button>

      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${song.title}`}
        className="rounded-xl px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-50"
      >
        Edit
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label={`Delete ${song.title}`}
        className="rounded-xl px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        Delete
      </button>
    </article>
  );
}