"use client";

import { levels } from "@/data/levels";
import {
  getProgress
} from "@/lib/storage";

import LevelCard from "./LevelCard";

import { useEffect, useState } from "react";

export default function LevelMap() {

  const [
    unlocked,
    setUnlocked
  ] = useState(1);

  const [
    stars,
    setStars
  ] = useState<Record<string, number>>({});

  useEffect(() => {

    const progress =
      getProgress();

    setUnlocked(
      progress.unlockedLevel
    );

    setStars(
      progress.stars
    );

  }, []);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">

      <div className="mb-10">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-500">
          Your Journey
        </p>

        <h1 className="mt-3 text-4xl font-black md:text-5xl">
          Master your keyboard.
        </h1>

        <p className="mt-4 max-w-2xl text-zinc-500">
          Complete levels, earn stars, build your
          combo and become a Typo master.
        </p>

      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {levels.map(level => (

          <LevelCard
            key={level.id}
            level={level}
            unlocked={
              level.id <= unlocked
            }
            stars={
              stars[level.id] || 0
            }
          />

        ))}

      </div>

    </div>
  );
}