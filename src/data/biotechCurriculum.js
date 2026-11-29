import { BIOTECH_TRACKS_PART_1 } from './biotechCurriculumPart1';
import { BIOTECH_TRACKS_PART_2 } from './biotechCurriculumPart2';

export const BIOTECH_TRACKS = [...BIOTECH_TRACKS_PART_1, ...BIOTECH_TRACKS_PART_2];

export const ALL_BIOTECH_CHAPTERS = BIOTECH_TRACKS.flatMap((track) =>
  track.chapters.map((chapter) => ({
    ...chapter,
    domain: 'biotech',
    trackId: track.id,
    trackNumeral: track.numeral,
    trackTitle: track.title,
  }))
);

export function getBiotechChapterById(id) {
  return ALL_BIOTECH_CHAPTERS.find((c) => c.id === id) || ALL_BIOTECH_CHAPTERS[0];
}

export function getAdjacentBiotechChapters(id) {
  const idx = ALL_BIOTECH_CHAPTERS.findIndex((c) => c.id === id);
  return {
    prev: idx > 0 ? ALL_BIOTECH_CHAPTERS[idx - 1] : null,
    next: idx >= 0 && idx < ALL_BIOTECH_CHAPTERS.length - 1 ? ALL_BIOTECH_CHAPTERS[idx + 1] : null,
  };
}
