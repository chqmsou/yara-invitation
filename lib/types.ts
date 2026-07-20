export type MeetWhen = "Tomorrow" | "This weekend" | "Next week" | "Custom";

export interface Answers {
  meetWhen: MeetWhen | null;
  customDate: string;
  meetWhere: string | null;
  food: string | null;
  vibe: string | null;
}

export interface OptionItem {
  id: string;
  label: string;
  emoji?: string;
}

export const STEP_LABELS = [
  "Hello",
  "The Question",
  "When",
  "Where",
  "Food",
  "Vibe",
  "Yours",
] as const;
