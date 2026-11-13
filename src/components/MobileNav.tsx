"use client";

import Link from "next/link";

import {
  Home,
  Gamepad2,
  Trophy,
  BarChart3
} from "lucide-react";

export default function MobileNav() {

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90 md:hidden">

      <div className="mx-auto flex max-w-md justify-around">

        <NavItem
          href="/"
          icon={
            <Home size={20} />
          }
          label="Home"
        />

        <NavItem
          href="/play"
          icon={
            <Gamepad2 size={20} />
          }
          label="Play"
        />

        <NavItem
          href="/stats"
          icon={
            <BarChart3 size={20} />
          }
          label="Stats"
        />

        <NavItem
          href="/achievements"
          icon={
            <Trophy size={20} />
          }
          label="Awards"
        />

      </div>

    </nav>
  );
}

function NavItem({
  href,
  icon,
  label
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {

  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-1 text-xs text-zinc-500"
    >
      {icon}
      {label}
    </Link>
  );
}