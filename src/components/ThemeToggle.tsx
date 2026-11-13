"use client";

import {
  Moon,
  Sun
} from "lucide-react";

import { useEffect, useState } from "react";

export default function ThemeToggle() {

  const [dark, setDark] =
    useState(true);

  useEffect(() => {

    const saved =
      localStorage.getItem(
        "typo-dark"
      );

    const isDark =
      saved === null
        ? true
        : saved === "true";

    setDark(isDark);

    document.documentElement.classList.toggle(
      "dark",
      isDark
    );

  }, []);

  function toggle() {

    const next = !dark;

    setDark(next);

    document.documentElement.classList.toggle(
      "dark",
      next
    );

    localStorage.setItem(
      "typo-dark",
      String(next)
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="rounded-xl border border-zinc-200 p-2.5 transition hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
    >
      {dark ? (
        <Sun size={17} />
      ) : (
        <Moon size={17} />
      )}
    </button>
  );
}