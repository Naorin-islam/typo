"use client";

import Link from "next/link";
import {
  Keyboard,
  Trophy,
  BarChart3,
  Settings
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

        <Link
          href="/"
          className="flex items-center gap-2"
        >

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black">
            <Keyboard size={20} />
          </div>

          <span className="text-xl font-black tracking-tight">
            TYPO
          </span>

        </Link>

        <nav className="hidden items-center gap-6 md:flex">

          <Link
            href="/play"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            Play
          </Link>

          <Link
            href="/stats"
            className="flex items-center gap-1 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <BarChart3 size={16} />
            Stats
          </Link>

          <Link
            href="/achievements"
            className="flex items-center gap-1 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <Trophy size={16} />
            Achievements
          </Link>

          <Link
            href="/settings"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
          >
            <Settings size={17} />
          </Link>

          <ThemeToggle />

        </nav>

        <div className="md:hidden">
          <ThemeToggle />
        </div>

      </div>

    </header>
  );
}