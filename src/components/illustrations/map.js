import {
  AutomationIllust,
  CareRobotIllust,
  CounselingIllust,
  EdgeChipIllust,
  EngineIllust,
  PhysicalAIIllust,
} from './index.jsx';

// 사업 분야 id → 일러스트 컴포넌트
export const ILLUSTRATIONS = {
  counseling: CounselingIllust,
  'care-robot': CareRobotIllust,
  'physical-ai': PhysicalAIIllust,
  engine: EngineIllust,
  'edge-ai': EdgeChipIllust,
  automation: AutomationIllust,
};
