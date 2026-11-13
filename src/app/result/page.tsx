"use client";

import Link from "next/link";

import {
  CheckCircle2,
  RotateCcw,
  Star,
  Trophy,
  XCircle
} from "lucide-react";

import {
  useEffect,
  useState
} from "react";

export default function ResultPage() {

  const [
    result,
    setResult
  ] = useState<any>(
    null
  );

  useEffect(() => {

    const data =
      localStorage.getItem(
        "typo-last-result"
      );

    if (data) {
      setResult(
        JSON.parse(data)
      );
    }

  }, []);

  if (!result) {

    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>No result found.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">

      <div className="mx-auto max-w-4xl px-5 py-16">

        <div className="text-center">

          {result.passed ? (
            <CheckCircle2
              size={56}
              className="mx-auto text-emerald-500"
            />
          ) : (
            <XCircle
              size={56}
              className="mx-auto text-red-500"
            />
          )}

          <p className="mt-5 text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
            {result.passed
              ? "Level Complete"
              : "Try Again"}
          </p>

          <h1 className="mt-3 text-5xl font-black md:text-6xl">
            {result.wpm}
            <span className="ml-2 text-2xl text-zinc-500">
              WPM
            </span>
          </h1>

          <p className="mt-3 text-zinc-500">
            {result.levelTitle}
          </p>

        </div>

        {/* Stars */}

        <div className="mt-8 flex justify-center gap-2">

          {[1, 2, 3].map(
            star => (
              <Star
                key={star}
                size={35}
                fill={
                  star <=
                  result.stars
                    ? "currentColor"
                    : "none"
                }
                className={
                  star <=
                  result.stars
                    ? "text-yellow-400"
                    : "text-zinc-300 dark:text-zinc-700"
                }
              />
            )
          )}

        </div>

        {/* Stats */}

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">

          <Card
            title="Accuracy"
            value={`${result.accuracy}%`}
          />

          <Card
            title="Errors"
            value={result.errors}
          />

          <Card
            title="Characters"
            value={result.characters}
          />

          <Card
            title="Score"
            value={result.score}
          />

        </div>

        {/* Target */}

        <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">

          <h2 className="font-bold">
            Level Target
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            <Target
              name="WPM"
              current={
                result.wpm
              }
              target={
                result.targetWpm
              }
            />

            <Target
              name="Accuracy"
              current={
                result.accuracy
              }
              target={
                result.targetAccuracy
              }
            />

          </div>

        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <Link
            href={`/play/${result.levelId}`}
            className="flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 font-semibold text-white dark:bg-white dark:text-black"
          >
            <RotateCcw
              size={17}
            />

            Try Again
          </Link>

          {result.passed && (
            <Link
              href={`/play/${
                result.levelId + 1
              }`}
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white"
            >
              Next Level
              →
            </Link>
          )}

          <Link
            href="/play"
            className="rounded-xl border px-6 py-3 font-semibold"
          >
            Level Map
          </Link>

        </div>

      </div>

    </main>
  );
}

function Card({
  title,
  value
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">

      <p className="text-xs font-medium text-zinc-500">
        {title}
      </p>

      <p className="mt-2 text-2xl font-black">
        {value}
      </p>

    </div>
  );
}

function Target({
  name,
  current,
  target
}: {
  name: string;
  current: number;
  target: number;
}) {

  const passed =
    current >= target;

  return (
    <div className="rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-800">

      <div className="flex justify-between">

        <span className="text-sm">
          {name}
        </span>

        <span
          className={
            passed
              ? "text-emerald-500"
              : "text-red-500"
          }
        >
          {passed
            ? "Passed"
            : "Not reached"}
        </span>

      </div>

      <div className="mt-3 flex items-end gap-2">

        <span className="text-2xl font-black">
          {current}
        </span>

        <span className="text-sm text-zinc-500">
          / {target}
        </span>

      </div>

    </div>
  );
}