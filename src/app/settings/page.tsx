"use client";

import Navbar from "@/components/Navbar";

import {
  useEffect,
  useState
} from "react";

import {
  clearAllData,
  getSettings,
  saveSettings
} from "@/lib/storage";

export default function SettingsPage() {

  const [
    settings,
    setSettings
  ] = useState(
    getSettings()
  );

  useEffect(() => {

    setSettings(
      getSettings()
    );

  }, []);

  function update(
    key: keyof typeof settings,
    value: any
  ) {

    const updated = {
      ...settings,
      [key]: value
    };

    setSettings(
      updated
    );

    saveSettings(
      updated
    );
  }

  function resetData() {

    const confirmed =
      confirm(
        "Delete all Typo progress and results?"
      );

    if (
      confirmed
    ) {
      clearAllData();
      location.reload();
    }
  }

  return (
    <main className="min-h-screen">

      <Navbar />

      <div className="mx-auto max-w-3xl px-5 py-12">

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-violet-500">
          Settings
        </p>

        <h1 className="mt-3 text-4xl font-black">
          Customize Typo
        </h1>

        <div className="mt-10 space-y-5">

          <Setting
            title="Sound Effects"
            description="Play sounds during typing."
            checked={
              settings.sound
            }
            onChange={
              value =>
                update(
                  "sound",
                  value
                )
            }
          />

          <Setting
            title="Live WPM"
            description="Show your current typing speed."
            checked={
              settings.showLiveWpm
            }
            onChange={
              value =>
                update(
                  "showLiveWpm",
                  value
                )
            }
          />

          <Setting
            title="Live Accuracy"
            description="Show current accuracy."
            checked={
              settings.showAccuracy
            }
            onChange={
              value =>
                update(
                  "showAccuracy",
                  value
                )
            }
          />

        </div>

        <div className="mt-10 rounded-3xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/20">

          <h2 className="font-bold text-red-600">
            Danger Zone
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            This will permanently remove your local
            progress, results and achievements.
          </p>

          <button
            onClick={
              resetData
            }
            className="mt-5 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white"
          >
            Reset All Data
          </button>

        </div>

      </div>

    </main>
  );
}

function Setting({
  title,
  description,
  checked,
  onChange
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (
    value: boolean
  ) => void;
}) {

  return (
    <div className="flex items-center justify-between rounded-3xl border border-zinc-200 p-6 dark:border-zinc-800">

      <div>

        <h3 className="font-bold">
          {title}
        </h3>

        <p className="mt-1 text-sm text-zinc-500">
          {description}
        </p>

      </div>

      <button
        onClick={() =>
          onChange(
            !checked
          )
        }
        className={`relative h-7 w-12 rounded-full transition ${
          checked
            ? "bg-violet-600"
            : "bg-zinc-300 dark:bg-zinc-700"
        }`}
      >

        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            checked
              ? "left-6"
              : "left-1"
          }`}
        />

      </button>

    </div>
  );
}