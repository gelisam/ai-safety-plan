import gsap from "gsap";

/**
 * A deferred animation builder: calling it materializes a fresh GSAP timeline
 * (so reusing a binding never aliases parent pointers or playheads).
 */
export type Anim = () => gsap.core.Timeline;

export const empty: Anim = () => gsap.timeline();

export function tween(
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars,
): Anim {
  return () => gsap.timeline().to(targets, vars);
}

/** Does nothing for `seconds`. Useful to delay a later animation within `seq`. */
export function wait(seconds: number): Anim {
  return () => gsap.timeline().to({}, { duration: seconds });
}

/** Sequential composition: run `a`, then `b`. */
export function seq(...anims: Anim[]): Anim {
  return () => {
    const tl = gsap.timeline();
    for (const make of anims) {
      tl.add(make());
    }
    return tl;
  };
}

/** Parallel with the same start time (aligned at t = 0 of the resulting timeline). */
export function parStart(...anims: Anim[]): Anim {
  return () => {
    const tl = gsap.timeline();
    for (const make of anims) {
      tl.add(make(), 0);
    }
    return tl;
  };
}

/** Start each animation `interval` seconds after the previous one; finish when all have finished. */
export function stagger(interval: number, ...anims: Anim[]): Anim {
  if (!Number.isFinite(interval) || interval < 0) {
    throw new RangeError("Stagger interval must be a finite non-negative number");
  }
  return () => {
    const tl = gsap.timeline();
    anims.forEach((make, index) => {
      tl.add(make(), index * interval);
    });
    return tl;
  };
}

/** Parallel aligned so all branches finish at the same end time. */
export function parEnd(...anims: Anim[]): Anim {
  return () => {
    const built = anims.map((make) => make());
    const maxEnd = Math.max(0, ...built.map((child) => child.totalDuration()));
    const tl = gsap.timeline();

    for (const child of built) {
      const offset = Math.max(0, maxEnd - child.totalDuration());
      tl.add(child, offset);
    }
    return tl;
  };
}

function fitParallel(
  anims: Anim[],
  pick: (durations: number[]) => number,
): Anim {
  return () => {
    const built = anims.map((make) => make());
    const durations = built.map((child) => child.totalDuration());
    const target = pick(durations);
    const tl = gsap.timeline();

    for (const child of built) {
      if (child.totalDuration() > 0 && Number.isFinite(target)) {
        child.totalDuration(target);
      }
      tl.add(child, 0);
    }
    return tl;
  };
}

/** Parallel, stretching/compressing each branch to match the longest duration. */
export const parLongest = (...anims: Anim[]): Anim =>
  fitParallel(anims, (ds) => Math.max(0, ...ds));

/** Parallel, stretching/compressing each branch to match the shortest positive duration. */
export const parShortest = (...anims: Anim[]): Anim =>
  fitParallel(anims, (ds) => {
    const positive = ds.filter((d) => d > 0);
    return positive.length > 0 ? Math.min(...positive) : 0;
  });

/** Fit an entire composite animation to an explicit total duration. */
export function fitDuration(seconds: number, anim: Anim): Anim {
  return () => {
    const tl = anim();
    if (tl.totalDuration() > 0) {
      tl.totalDuration(seconds);
    }
    return tl;
  };
}
