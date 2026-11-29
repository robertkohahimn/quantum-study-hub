import { TRACKS_PART_1 } from './curriculumPart1';
import { TRACKS_PART_2 } from './curriculumPart2';
import { ALL_ROBOTICS_CHAPTERS } from './roboticsCurriculum';
import { ALL_BIOTECH_CHAPTERS } from './biotechCurriculum';

export const CURRICULUM_TRACKS = [...TRACKS_PART_1, ...TRACKS_PART_2];

export const ALL_CHAPTERS = CURRICULUM_TRACKS.flatMap((track) =>
  track.chapters.map((chapter) => ({
    ...chapter,
    domain: 'quantum',
    trackId: track.id,
    trackNumeral: track.numeral,
    trackTitle: track.title,
    trackLevel: track.level,
  }))
);

export function getChapterById(id) {
  return ALL_CHAPTERS.find((c) => c.id === id) || ALL_CHAPTERS[0];
}

export function getAnyChapterById(id) {
  return (
    ALL_CHAPTERS.find((c) => c.id === id) ||
    ALL_ROBOTICS_CHAPTERS.find((c) => c.id === id) ||
    ALL_BIOTECH_CHAPTERS.find((c) => c.id === id) ||
    null
  );
}

export function getAdjacentChapters(id) {
  const index = ALL_CHAPTERS.findIndex((c) => c.id === id);
  return {
    prev: index > 0 ? ALL_CHAPTERS[index - 1] : null,
    next: index >= 0 && index < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[index + 1] : null,
  };
}
