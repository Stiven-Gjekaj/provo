// The rules of the selling path. This file does not draw.

export const STEPS = ["report", "backup", "move", "stop", "accounts", "sim", "handoff", "erase", "final"];

// The steps for the second device, which reads them during the erase.
export const ERASE_STEPS = ["stop", "erase", "final"];

// Each device file must have these steps. It can also have "move".
export const DEVICE_STEPS = ["backup", "accounts", "sim", "erase", "final"];

// On some devices the sign-out can also erase, so the accounts are locked too.
const LOCKED = ["accounts", "sim", "handoff", "erase", "final"];

// Return the stop screen until the seller says that the backup works.
export function openStep(step, marks) {
  return LOCKED.includes(step) && marks.stop !== "yes" ? "stop" : step;
}

export function nextStep(path, step) {
  return path[path.indexOf(step) + 1] ?? null;
}

// The step to continue with: the first one that has no answer.
export function firstOpenStep(path, marks) {
  return openStep(path.find((step) => !marks[step]) ?? path.at(-1), marks);
}

// The steps that can lose data or lock the device when the seller skips them.
export function skippedSteps(marks) {
  return ["backup", "move", "accounts", "sim"].filter((step) => marks[step] !== "done");
}
