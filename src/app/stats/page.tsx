"use client";

import {
  useEffect,
  useState
} from "react";

import Navbar from "@/components/Navbar";

import {
  getResults,
  getProgress
} from "@/lib/storage";

export default function StatsPage() {

  const [
    results,
    setResults
  ] = useState<any[]>([]);

  const [
    progress,
    setProgress
  ] = useState<any>(
    null
  );

  useEffect(() => {

    setResults(
      getResults()
    );

    setProgress(
      getProgress()
    );

  }, []);

  const bestWpm =
    results.length
      ? Math.max(
          ...results.map(
            r => r.wpm
          )
        )
      : 0;

  const averageWpm =
    results.length
      ? Math.round(
          results.reduce(
            (
              total,
              result
            ) =>
              total +
              result.wpm,
            0
          ) /
            results.length
        )
      : 0;

  const bestAccuracy =
    results.length
      ? Math.max(
          ...results.map(
            r =>
              r.accuracy
          )
        )
      : 0;

  return (
    <main className="min-h-screen">

      <Navbar />

      <div className="mx-auto max-w-7xl px-5 py-12">

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
          Statistics
        </p>

        <h1 className="mt-3 text-4xl font-black">
          Your performance
        </h1>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <Stat
            title="Best WPM"
            value={bestWpm}
          />

          <Stat
            title="Average WPM"
            value={averageWpm}
          />

          <Stat
            title="Best Accuracy"
            value={`${bestAccuracy}%`}
          />

          <Stat
            title="Tests"
            value={
              results.length
            }
          />

        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">

          <div className="rounded-3xl border border-zinc-200 p-6 dark:border-zinc-800">

            <p className="text-sm text-zinc-500">
              Levels completed
            </p>

            <p className="mt-3 text-5xl font-black">
              {
                progress
                  ?.completedLevels
                  ?.length || 0
              }
              <span className="text-xl text-zinc-500">
                /20
              </span>
            </p>

          </div>

          <div className="rounded-3xl border border-zinc-200 p-6 dark:border-zinc-800">

            <p className="text-sm text-zinc-500">
              Total XP
            </p>

            <p className="mt-3 text-5xl font-black">
              {
                progress?.xp ||
                0
              }
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}

function Stat({
  title,
  value
}: {
  title: string;
  value: string | number;
}) {

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">

      <p className="text-sm text-zinc-500">
        {title}
      </p>

      <p className="mt-3 text-4xl font-black">
        {value}
      </p>

    </div>
  );
}