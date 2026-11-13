"use client";

import Navbar from "@/components/Navbar";
import AchievementCard from "@/components/AchievementCard";

import {
  achievements
} from "@/data/achievements";

import {
  useEffect,
  useState
} from "react";

import {
  getResults,
  getProgress
} from "@/lib/storage";

export default function AchievementsPage() {

  const [
    unlocked,
    setUnlocked
  ] = useState<string[]>(
    []
  );

  useEffect(() => {

    const results =
      getResults();

    const progress =
      getProgress();

    const ids: string[] =
      [];

    if (
      results.length > 0
    ) {
      ids.push(
        "first-test"
      );
    }

    if (
      results.some(
        r => r.wpm >= 30
      )
    ) {
      ids.push(
        "speed-30"
      );
    }

    if (
      results.some(
        r => r.wpm >= 60
      )
    ) {
      ids.push(
        "speed-60"
      );
    }

    if (
      results.some(
        r => r.accuracy === 100
      )
    ) {
      ids.push(
        "accuracy-100"
      );
    }

    if (
      progress.completedLevels
        .length >= 10
    ) {
      ids.push(
        "level-10"
      );
    }

    if (
      progress.completedLevels
        .length >= 20
    ) {
      ids.push(
        "level-20"
      );
    }

    setUnlocked(ids);

  }, []);

  return (
    <main className="min-h-screen">

      <Navbar />

      <div className="mx-auto max-w-7xl px-5 py-12">

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
          Achievements
        </p>

        <h1 className="mt-3 text-4xl font-black">
          Your milestones
        </h1>

        <p className="mt-3 text-zinc-500">
          Complete challenges and unlock badges.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {achievements.map(
            achievement => (

              <AchievementCard
                key={
                  achievement.id
                }
                {...achievement}
                unlocked={
                  unlocked.includes(
                    achievement.id
                  )
                }
              />

            )
          )}

        </div>

      </div>

    </main>
  );
}