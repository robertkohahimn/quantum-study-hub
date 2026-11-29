import { QUANTUM_BRIDGES_PART_1 } from './quantumBridgesPart1';
import { QUANTUM_BRIDGES_PART_2 } from './quantumBridgesPart2';

export const QUANTUM_BRIDGES = {
  ...QUANTUM_BRIDGES_PART_1,
  ...QUANTUM_BRIDGES_PART_2,
};

export function getChapterBridge(chapterId) {
  return QUANTUM_BRIDGES[chapterId] || null;
}
