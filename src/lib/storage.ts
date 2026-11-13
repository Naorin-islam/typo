import {
    Progress,
    Settings,
    TestResult
  } from "@/types";
  
  const RESULTS_KEY =
    "typo-results";
  
  const PROGRESS_KEY =
    "typo-progress";
  
  const SETTINGS_KEY =
    "typo-settings";
  
  const defaultProgress: Progress = {
    unlockedLevel: 1,
    xp: 0,
    completedLevels: [],
    stars: {}
  };
  
  const defaultSettings: Settings = {
    theme: "violet",
    darkMode: true,
    sound: false,
    showLiveWpm: true,
    showAccuracy: true
  };
  
  export function getResults(): TestResult[] {
    if (typeof window === "undefined") {
      return [];
    }
  
    const data =
      localStorage.getItem(
        RESULTS_KEY
      );
  
    return data
      ? JSON.parse(data)
      : [];
  }
  
  export function saveResult(
    result: TestResult
  ) {
    const results =
      getResults();
  
    localStorage.setItem(
      RESULTS_KEY,
      JSON.stringify([
        result,
        ...results
      ])
    );
  }
  
  export function getProgress(): Progress {
    if (typeof window === "undefined") {
      return defaultProgress;
    }
  
    const data =
      localStorage.getItem(
        PROGRESS_KEY
      );
  
    return data
      ? JSON.parse(data)
      : defaultProgress;
  }
  
  export function saveProgress(
    progress: Progress
  ) {
    localStorage.setItem(
      PROGRESS_KEY,
      JSON.stringify(progress)
    );
  }
  
  export function updateLevelProgress(
    levelId: number,
    stars: number,
    xp: number
  ) {
    const progress =
      getProgress();
  
    const completed =
      new Set(
        progress.completedLevels
      );
  
    completed.add(levelId);
  
    const updatedStars = {
      ...progress.stars,
      [levelId]: Math.max(
        progress.stars[levelId] || 0,
        stars
      )
    };
  
    saveProgress({
      unlockedLevel:
        Math.max(
          progress.unlockedLevel,
          levelId + 1
        ),
  
      xp:
        progress.xp + xp,
  
      completedLevels:
        Array.from(completed),
  
      stars:
        updatedStars
    });
  }
  
  export function getSettings(): Settings {
    if (typeof window === "undefined") {
      return defaultSettings;
    }
  
    const data =
      localStorage.getItem(
        SETTINGS_KEY
      );
  
    return data
      ? JSON.parse(data)
      : defaultSettings;
  }
  
  export function saveSettings(
    settings: Settings
  ) {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify(settings)
    );
  }
  
  export function clearAllData() {
    localStorage.removeItem(
      RESULTS_KEY
    );
  
    localStorage.removeItem(
      PROGRESS_KEY
    );
  
    localStorage.removeItem(
      SETTINGS_KEY
    );
  }