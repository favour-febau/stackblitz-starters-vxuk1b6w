interface TransposeControlsProps {
  transposeAmount: number;
  onTransposeDown: () => void;
  onTransposeUp: () => void;
  onReset: () => void;
  onSave: () => void;
}

export default function TransposeControls({
  transposeAmount,
  onTransposeDown,
  onTransposeUp,
  onReset,
  onSave,
}: TransposeControlsProps) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <span className="text-sm font-semibold text-slate-600">
        Transpose
      </span>

      <div className="flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white">
        <button
          type="button"
          onClick={onTransposeDown}
          aria-label="Transpose down one semitone"
          className="px-4 py-2 text-xl font-bold transition hover:bg-slate-100"
        >
          −
        </button>

        <span className="min-w-20 border-x border-slate-300 px-4 py-2 text-center font-semibold">
          {transposeAmount > 0
            ? `+${transposeAmount}`
            : transposeAmount}
        </span>

        <button
          type="button"
          onClick={onTransposeUp}
          aria-label="Transpose up one semitone"
          className="px-4 py-2 text-xl font-bold transition hover:bg-slate-100"
        >
          +
        </button>
      </div>

      {transposeAmount !== 0 && (
        <>
          <button
            type="button"
            onClick={onReset}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={onSave}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Save this key
          </button>
        </>
      )}
    </div>
  );
}