import { ROBOTICS_TRACKS_PART_1 } from './roboticsCurriculumPart1';
import { ROBOTICS_TRACKS_PART_2 } from './roboticsCurriculumPart2';

export const ROBOTICS_TRACKS = [...ROBOTICS_TRACKS_PART_1, ...ROBOTICS_TRACKS_PART_2];

export const ALL_ROBOTICS_CHAPTERS = ROBOTICS_TRACKS.flatMap((track) =>
  track.chapters.map((chapter) => ({
    ...chapter,
    domain: 'robotics',
    trackId: track.id,
    trackNumeral: track.numeral,
    trackTitle: track.title,
    trackLevel: track.level,
  }))
);

export function getRoboticsChapterById(id) {
  return ALL_ROBOTICS_CHAPTERS.find((c) => c.id === id) || ALL_ROBOTICS_CHAPTERS[0];
}

export function getAdjacentRoboticsChapters(id) {
  const index = ALL_ROBOTICS_CHAPTERS.findIndex((c) => c.id === id);
  return {
    prev: index > 0 ? ALL_ROBOTICS_CHAPTERS[index - 1] : null,
    next:
      index >= 0 && index < ALL_ROBOTICS_CHAPTERS.length - 1
        ? ALL_ROBOTICS_CHAPTERS[index + 1]
        : null,
  };
}
