import type {
  ExperimentMetadata,
  ModelComplexity,
  SafetyPropertyComplexity,
} from "./data-model.js";

const modelComplexityLevels: Record<ModelComplexity, number> = {
  "dynamic-programming": 1,
  "handcrafted-mlps": 2,
  "trained-mlps": 3,
  "attention-and-layer-norms": 4,
  "gridworld-agents": 5,
  "language-models": 6,
  "large-models": 7,
};

const safetyPropertyComplexityLevels: Record<SafetyPropertyComplexity, number> = {
  "range-analysis": 1,
  "piecewise-linear-decomposition": 2,
  "temporal-logic": 3,
  decompilation: 4,
  "trusted-model": 5,
};

const modelComplexityFirstX = 180;
const modelComplexityLastX = 882;
const safetyPropertyComplexityFirstY = 440;
const safetyPropertyComplexityLastY = 110;

export const modelComplexityX = (level: number): number =>
  modelComplexityFirstX +
  ((level - 1) * (modelComplexityLastX - modelComplexityFirstX)) /
    (Object.keys(modelComplexityLevels).length - 1);

export const safetyPropertyComplexityY = (level: number): number =>
  safetyPropertyComplexityFirstY +
  ((level - 1) * (safetyPropertyComplexityLastY - safetyPropertyComplexityFirstY)) /
    (Object.keys(safetyPropertyComplexityLevels).length - 1);

export const experimentPosition = (
  experiment: ExperimentMetadata,
): { x: number; y: number } => ({
  x: modelComplexityX(modelComplexityLevels[experiment.modelComplexity]),
  y: safetyPropertyComplexityY(
    safetyPropertyComplexityLevels[experiment.safetyPropertyComplexity],
  ),
});
