const sharpNotes = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];

const flatNotes = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
];

const notePositions: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

export function transposeNote(note: string, semitones: number) {
  const currentPosition = notePositions[note];

  if (currentPosition === undefined) {
    return note;
  }

  const newPosition = (currentPosition + semitones + 12) % 12;

  const shouldUseFlats =
    note.includes("b") ||
    ["F", "Bb", "Eb", "Ab", "Db", "Gb"].includes(note);

  return shouldUseFlats
    ? flatNotes[newPosition]
    : sharpNotes[newPosition];
}

function transposeChord(chord: string, semitones: number) {
  const match = chord.match(
    /^([A-G](?:#|b)?)([^/\s]*)(?:\/([A-G](?:#|b)?))?$/,
  );

  if (!match) {
    return chord;
  }

  const [, root, ending, bassNote] = match;

  const transposedRoot = transposeNote(root, semitones);

  const transposedBass = bassNote
    ? `/${transposeNote(bassNote, semitones)}`
    : "";

  return `${transposedRoot}${ending}${transposedBass}`;
}

function isChordToken(token: string) {
  const cleanedToken = token.replace(
    /^[|()[\]{}]+|[|()[\]{}.,]+$/g,
    "",
  );

  if (!cleanedToken) {
    return true;
  }

  return /^([A-G](?:#|b)?)([^/\s]*)(?:\/([A-G](?:#|b)?))?$/.test(
    cleanedToken,
  );
}

export function transposeChart(chart: string, semitones: number) {
  if (semitones === 0) {
    return chart;
  }

  return chart
    .split("\n")
    .map((line) => {
      const tokens = line.trim().split(/\s+/).filter(Boolean);

      if (tokens.length === 0) {
        return line;
      }

      const looksLikeChordLine = tokens.every(isChordToken);

      if (!looksLikeChordLine) {
        return line;
      }

      return line.replace(
        /[A-G](?:#|b)?[^/\s|()[\]{},.]*(?:\/[A-G](?:#|b)?)?/g,
        (chord) => transposeChord(chord, semitones),
      );
    })
    .join("\n");
}