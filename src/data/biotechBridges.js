import { BIOTECH_BRIDGES_PART_1 } from './biotechBridgesPart1';
import { BIOTECH_BRIDGES_PART_2 } from './biotechBridgesPart2';

export const BIOTECH_BRIDGES = {
  ...BIOTECH_BRIDGES_PART_1,
  ...BIOTECH_BRIDGES_PART_2,
};

export function getBiotechChapterBridge(chapterId) {
  return BIOTECH_BRIDGES[chapterId] || null;
}
