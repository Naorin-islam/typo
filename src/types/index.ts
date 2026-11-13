export type Difficulty =
  | "easy"
  | "medium"
  | "hard";

export type Language =
  | "english"
  | "bangla";

export type Theme =
  | "violet"
  | "blue"
  | "green";

export type Level = {
  id: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  duration: number;
  targetWpm: number;
  targetAccuracy: number;
  xp: number;
};

export type TestResult = {
  id: string;
  levelId: number;
  wpm: number;
  accuracy: number;
  errors: number;
  characters: number;
  correctCharacters: number;
  duration: number;
  stars: number;
  score: number;
  language: Language;
  date: string;
};

export type Progress = {
  unlockedLevel: number;
  xp: number;
  completedLevels: number[];
  stars: Record<string, number>;
};

export type Settings = {
  theme: Theme;
  darkMode: boolean;
  sound: boolean;
  showLiveWpm: boolean;
  showAccuracy: boolean;
};