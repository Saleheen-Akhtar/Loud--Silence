export const VEIL_LIFT_EVENT = "jj:veil-lift";
export const HERO_READY_EVENT = "jj:hero-ready";

export const EASE_VALUES = {
  editorial: "cubic-bezier(0.65, 0.05, 0.36, 1)",
  ui: "cubic-bezier(0.4, 0, 0.2, 1)",
  reveal: "cubic-bezier(0.16, 1, 0.3, 1)",
  cover: "cubic-bezier(0.85, 0, 0.15, 1)",
} as const;

export const DEFAULT_SCROLL_TRIGGER = {
  start: "top 80%",
  end: "bottom 60%",
  scrub: 0.6,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px), (max-width: 900px) and (pointer: coarse)").matches;
}

export function isVeilLifted(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.hasAttribute("data-veil-lifted");
}

export function dispatchVeilLift(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  document.documentElement.setAttribute("data-veil-lifted", "true");
  window.dispatchEvent(new CustomEvent(VEIL_LIFT_EVENT));
}

export function resetVeilLift(): void {
  if (typeof document === "undefined") return;
  document.documentElement.removeAttribute("data-veil-lifted");
}
