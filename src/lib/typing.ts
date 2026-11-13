export function calculateWPM(
    correctCharacters: number,
    elapsedSeconds: number
  ) {
    if (elapsedSeconds < 3) return 0;
  
    const words =
      correctCharacters / 5;
  
    const minutes =
      elapsedSeconds / 60;
  
    return Math.round(
      words / minutes
    );
  }
  
  export function calculateAccuracy(
    totalCharacters: number,
    correctCharacters: number
  ) {
    if (totalCharacters === 0) {
      return 100;
    }
  
    return Math.round(
      (correctCharacters /
        totalCharacters) *
        100
    );
  }
  
  export function calculateStars(
    wpm: number,
    accuracy: number,
    targetWpm: number,
    targetAccuracy: number
  ) {
    if (
      wpm >= targetWpm &&
      accuracy >= targetAccuracy
    ) {
      if (
        wpm >= targetWpm * 1.25 &&
        accuracy >= 97
      ) {
        return 3;
      }
  
      return 2;
    }
  
    if (
      wpm >= targetWpm * 0.8 &&
      accuracy >= targetAccuracy - 5
    ) {
      return 1;
    }
  
    return 0;
  }