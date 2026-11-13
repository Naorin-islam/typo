"use client";

import Link from "next/link";

import {
  Lock,
  Play,
  Star
} from "lucide-react";

import { Level } from "@/types";

type Props = {
  level: Level;
  unlocked: boolean;
  stars: number;
};

export default function LevelCard({
  level,
  unlocked,
  stars
}: Props) {

  return (
    <div
      className={`group relative rounded-3xl border p-5 transition ${
        unlocked
          ? "border-zinc-200 bg-white hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          : "border-zinc-200/50 bg-zinc-100 opacity-60 dark:border-zinc-800 dark:bg-zinc-900/40"
      }`}
    >

      <div className="mb-5 flex items-center justify-between">

        <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
          Level {level.id}
        </span>

        {unlocked ? (
          <Play
            size={17}
            className="text-violet-500"
          />
        ) : (
          <Lock size={17} />
        )}

      </div>

      <h3 className="text-lg font-bold">
        {level.title}
      </h3>

      <p className="mt-2 min-h-10 text-sm text-zinc-500">
        {level.description}
      </p>

      <div className="mt-5 flex items-center gap-4 text-xs text-zinc-500">

        <span>
          {level.targetWpm} WPM
        </span>

        <span>
          {level.targetAccuracy}%
        </span>

        <span>
          {level.duration}s
        </span>

      </div>

      <div className="mt-4 flex items-center gap-1">

        {[1, 2, 3].map(
          star => (
            <Star
              key={star}
              size={16}
              fill={
                star <= stars
                  ? "currentColor"
                  : "none"
              }
              className={
                star <= stars
                  ? "text-yellow-400"
                  : "text-zinc-300 dark:text-zinc-700"
              }
            />
          )
        )}

      </div>

      {unlocked && (
        <Link
          href={`/play/${level.id}`}
          className="mt-5 flex w-full items-center justify-center rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] dark:bg-white dark:text-black"
        >
          Play Level
        </Link>
      )}

    </div>
  );
}