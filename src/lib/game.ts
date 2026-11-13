export function calculateScore(
    wpm: number,
    accuracy: number,
    combo: number
  ) {
    const accuracyMultiplier =
      accuracy / 100;
  
    const comboMultiplier =
      1 + Math.min(combo / 100, 1);
  
    return Math.round(
      wpm *
        100 *
        accuracyMultiplier *
        comboMultiplier
    );
  }