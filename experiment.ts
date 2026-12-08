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

export interface ExperimentLink {
  label: string;
  url: string;
}

export interface ExperimentPopup {
  explanation: string;
  verified: string;
  draw: (target: unknown) => void;
}

export interface ExperimentPage {
  illustration: string;
  explanation: string;
  verified: string;
  links?: readonly ExperimentLink[];
  draw: (target: unknown) => void;
}

export interface ExperimentMetadata {
  id: string;
  title: string;
  status: ExperimentStatus;
  modelComplexity: ModelComplexity;
  safetyPropertyComplexity: SafetyPropertyComplexity;
  popup: ExperimentPopup;
  page?: ExperimentPage;
}
