import type { ReactNode } from "react";

// Helpers for the simple drawn part illustrations (200x200 canvas).
// Swap in real photos later by setting `photo` on a part.

export const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">{children}</svg>
);

/** n evenly spaced angles (radians) around a circle. */
export const angles = (n: number, start = 0) => Array.from({ length: n }, (_, i) => start + (i * 2 * Math.PI) / n);

/** Point at radius r and angle a around (cx, cy). */
export const polar = (cx: number, cy: number, r: number, a: number) => ({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });

/** SVG points string for a hexagon. */
export const hexPoints = (cx: number, cy: number, r: number) =>
  angles(6, Math.PI / 6).map((a) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`).join(" ");
