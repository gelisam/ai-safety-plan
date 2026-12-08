export type ExperimentStatus = "done" | "planned";

export type ModelComplexity =
  | "dynamic-programming"
  | "handcrafted-mlps"
  | "trained-mlps"
  | "attention-and-layer-norms"
  | "gridworld-agents"
  | "language-models"
  | "large-models";

export type SafetyPropertyComplexity =
  | "range-analysis"
  | "piecewise-linear-decomposition"
  | "temporal-logic"
  | "decompilation"
  | "trusted-model";

export interface ExperimentPosition {
  x: ModelComplexity;
  y: SafetyPropertyComplexity;
}

export interface ExperimentLink {
  label: string;
  url: string;
}

export interface ExperimentPage {
  illustration: string;
  explanation: string;
  verified: string;
  links?: readonly ExperimentLink[];
}

export interface ExperimentMetadata {
  id: "A" | "B" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";
  title: string;
  status: ExperimentStatus;
  position: ExperimentPosition;
  popupText: string;
  links: readonly ExperimentLink[];
  page?: ExperimentPage;
  draw: (target: unknown) => void;
}
