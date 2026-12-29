import type { ReactElement } from "react";

export type CarSystem =
  | "Engine" | "Ignition" | "Brakes" | "Cooling" | "Electrical" | "Air & Fuel" | "Lubrication"
  | "Exhaust" | "Suspension" | "Drivetrain" | "Wheels & Tires" | "Exterior";

export interface Part {
  id: string;
  name: string;
  system: CarSystem;
  /** One short sentence: what it does. */
  fact: string;
  /** Drawn illustration. Used when no photo is provided. */
  art: ReactElement;
  /** Optional real photo, e.g. "parts/spark-plug.jpg" (put files in /public/parts). No leading slash. */
  photo?: string;
}

export interface Question {
  part: Part;
  options: string[];
}

export interface Progress {
  streak: number;
  maxStreak: number;
  lastPlayed: string | null; // YYYY-MM-DD
  /** Results per day: true = correct, in question order. */
  history: Record<string, boolean[]>;
}
