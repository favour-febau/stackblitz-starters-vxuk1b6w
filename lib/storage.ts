import { Song } from "@/types/song";

const STORAGE_KEY = "chordchart-songs";

export function loadSongs(): Song[] {
  try {
    const savedSongs = window.localStorage.getItem(STORAGE_KEY);

    if (!savedSongs) {
      return [];
    }

    return JSON.parse(savedSongs) as Song[];
  } catch (error) {
    console.error("Unable to load saved songs:", error);
    return [];
  }
}

export function saveSongs(songs: Song[]) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(songs),
    );
  } catch (error) {
    console.error("Unable to save songs:", error);
  }
}