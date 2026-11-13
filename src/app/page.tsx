import Link from "next/link";

import {
  ArrowRight,
  Flame,
  Keyboard,
  Target,
  Trophy,
  Zap
} from "lucide-react";

import Navbar from "@/components/Navbar";

export default function Home() {

  return (
    <main className="min-h-screen">

      <Navbar />

      {/* Hero */}

      <section className="relative overflow-hidden">

        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-24 text-center md:py-32">

          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-600 dark:border-violet-900 dark:bg-violet-950/30 dark:text-violet-300">

            <Zap size={14} />

            THE TYPING GAME

          </div>

          <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-black tracking-tight md:text-7xl">

            Type.
            <span className="gradient-text">
              {" "}Level Up.
            </span>

            <br />

            Master.

          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-500">

            Turn typing practice into a game.
            Complete levels, build combos,
            earn stars and become faster
            every day.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">

            <Link
              href="/play"
              className="flex items-center gap-2 rounded-2xl bg-zinc-900 px-7 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 dark:bg-white dark:text-black"
            >
              Start Playing

              <ArrowRight
                size={18}
              />

            </Link>

            <Link
              href="/stats"
              className="rounded-2xl border border-zinc-200 px-7 py-4 font-bold dark:border-zinc-800"
            >
              View Stats
            </Link>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="mx-auto max-w-7xl px-5 pb-24">

        <div className="grid gap-5 md:grid-cols-4">

          <Feature
            icon={
              <Keyboard />
            }
            title="20 Levels"
            text="Progress from beginner to typing master."
          />

          <Feature
            icon={
              <Flame />
            }
            title="Combo System"
            text="Keep typing accurately to build your combo."
          />

          <Feature
            icon={
              <Target />
            }
            title="Real Metrics"
            text="Track WPM, accuracy, errors and score."
          />

          <Feature
            icon={
              <Trophy />
            }
            title="Achievements"
            text="Unlock milestones as you improve."
          />

        </div>

      </section>

      {/* CTA */}

      <section className="border-y border-zinc-200 dark:border-zinc-800">

        <div className="mx-auto max-w-4xl px-5 py-20 text-center">

          <h2 className="text-4xl font-black">
            Ready to become faster?
          </h2>

          <p className="mt-4 text-zinc-500">
            Your keyboard journey starts now.
          </p>

          <Link
            href="/play"
            className="mt-8 inline-flex rounded-2xl bg-violet-600 px-7 py-4 font-bold text-white"
          >
            Play Typo
          </Link>

        </div>

      </section>

    </main>
  );
}

function Feature({
  icon,
  title,
  text
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {

  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">

      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
        {icon}
      </div>

      <h3 className="font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-zinc-500">
        {text}
      </p>

    </div>
  );
}