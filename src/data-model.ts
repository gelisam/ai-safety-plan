export type ExperimentStatus = "done" | "planned";

export type ModelComplexity =
  | "no-neurons"
  | "handcrafted-mlps"
  | "trained-mlps"
  | "attention-and-layer-norms"
  | "gridworld-agents"
  | "language-models"
  | "large-models";

export type SafetyPropertyComplexity =
  | "range-analysis"
  | "temporal-logic"
  | "decompilation"
  | "staged-type-theory"
  | "trusted-model";

export interface ExperimentLink {
  label: string;
  url: string;
}

export interface ExperimentPopup {
  explanation: string;
  draw: (target: unknown) => void;
}

export interface ExperimentPage {
  objective: readonly string[];
  simplifications: readonly string[];
  approach: readonly string[];
  guarantees: readonly string[];
  limitations: readonly string[];
  links?: readonly ExperimentLink[];
  draw: (target: unknown) => void;
}

export interface ExperimentMetadata {
  id: string;
  title: string;
  status: ExperimentStatus;
  modelComplexity: ModelComplexity;
  safetyPropertyComplexity: SafetyPropertyComplexity;
  prerequisites?: readonly string[];
  icon: string;
  popup: ExperimentPopup;
  page?: ExperimentPage;
}
