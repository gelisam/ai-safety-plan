import type { gsap } from "gsap";
import type { ExperimentPage } from "./data-model.js";

type Animation = NonNullable<ExperimentPage["animation"]>;

const FRAME_SECONDS = 1 / 30;

// Seeks pass `false` so GSAP still fires the timeline's onUpdate, which re-renders the animation.
const addDebugControls = (target: Element, timeline: gsap.core.Timeline) => {
  const container = document.createElement("div");
  container.className = "animation-debug-controls";

  const playButton = document.createElement("button");
  playButton.type = "button";
  const updatePlayButton = () => {
    playButton.textContent = timeline.paused() ? "Play" : "Pause";
  };
  playButton.addEventListener("click", () => {
    timeline.paused(!timeline.paused());
    updatePlayButton();
  });
  container.append(playButton);

  const addButton = (label: string, onClick: () => void) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", onClick);
    container.append(button);
  };
  const seek = (seconds: number) => {
    timeline.pause();
    updatePlayButton();
    timeline.totalTime(Math.max(0, seconds), false);
  };

  addButton("Restart", () => timeline.totalTime(0, false));
  addButton("Previous frame", () => seek(timeline.totalTime() - FRAME_SECONDS));
  addButton("Next frame", () => seek(timeline.totalTime() + FRAME_SECONDS));
  updatePlayButton();

  target.parentElement?.append(container);
};

export const runAnimation = (target: Element, animation: Animation): void => {
  const timeline = animation(target);
  if (new URLSearchParams(window.location.search).has("debug")) {
    addDebugControls(target, timeline);
  }
};
