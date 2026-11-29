import { ROBOTICS_BRIDGES_PART_1 } from './roboticsBridgesPart1';
import { ROBOTICS_BRIDGES_PART_2 } from './roboticsBridgesPart2';

export const ROBOTICS_BRIDGES = {
  ...ROBOTICS_BRIDGES_PART_1,
  ...ROBOTICS_BRIDGES_PART_2,
};

export function getRoboticsChapterBridge(chapterId) {
  return ROBOTICS_BRIDGES[chapterId] || null;
}
