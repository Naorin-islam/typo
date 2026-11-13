"use client";

import {
  useEffect,
  useRef,
  useState
} from "react";

import { useRouter } from "next/navigation";

import {
  RotateCcw,
  Flame,
  Timer,
  Target
} from "lucide-react";

import {
  Level,
  Language
} from "@/types";

import {
  getRandomParagraph
} from "@/data/paragraphs";

import {
  calculateAccuracy,
  calculateStars,
  calculateWPM
} from "@/lib/typing";

import {
  calculateScore
} from "@/lib/game";

import {
  saveResult,
  updateLevelProgress
} from "@/lib/storage";

type Props = {
  level: Level;
};

export default function TypingGame({
  level
}: Props) {

  const router =
    useRouter();

  const textareaRef =
    useRef<HTMLTextAreaElement>(
      null
    );

  const [language, setLanguage] =
    useState<Language>("english");

  const [text, setText] =
    useState("");

  const [input, setInput] =
    useState("");

  const [timeLeft, setTimeLeft] =
    useState(level.duration);

  const [started, setStarted] =
    useState(false);

  const [finished, setFinished] =
    useState(false);

  const [correct, setCorrect] =
    useState(0);

  const [errors, setErrors] =
    useState(0);

  const [combo, setCombo] =
    useState(0);

  const [
    bestCombo,
    setBestCombo
  ] = useState(0);

  const [
    startTime,
    setStartTime
  ] = useState<number | null>(
    null
  );

  useEffect(() => {

    setText(
      getRandomParagraph(
        language,
        level.difficulty
      )
    );

  }, [
    language,
    level.difficulty
  ]);

  useEffect(() => {

    if (
      !started ||
      finished
    ) {
      return;
    }

    if (timeLeft <= 0) {

      finishGame();

      return;
    }

    const interval =
      setInterval(() => {

        setTimeLeft(
          previous =>
            previous - 1
        );

      }, 1000);

    return () =>
      clearInterval(interval);

  }, [
    started,
    finished,
    timeLeft
  ]);

  function resetGame() {

    setText(
      getRandomParagraph(
        language,
        level.difficulty
      )
    );

    setInput("");

    setTimeLeft(
      level.duration
    );

    setStarted(false);
    setFinished(false);

    setCorrect(0);
    setErrors(0);

    setCombo(0);
    setBestCombo(0);

    setStartTime(null);

    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);
  }

  function handleInput(
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) {

    if (finished) return;

    const value =
      e.target.value;

    if (!started) {

      setStarted(true);

      setStartTime(
        Date.now()
      );

    }

    setInput(value);

    let correctCount = 0;
    let errorCount = 0;

    for (
      let i = 0;
      i < value.length;
      i++
    ) {

      if (
        value[i] === text[i]
      ) {
        correctCount++;
      } else {
        errorCount++;
      }

    }

    setCorrect(
      correctCount
    );

    setErrors(
      errorCount
    );

    const last =
      value.length - 1;

    if (
      last >= 0 &&
      value[last] ===
        text[last]
    ) {

      setCombo(previous => {

        const next =
          previous + 1;

        setBestCombo(
          best =>
            Math.max(
              best,
              next
            )
        );

        return next;
      });

    } else {

      setCombo(0);

    }

    if (
      value.length >=
      text.length
    ) {

      finishGame();
    }
  }

  function finishGame() {

    if (finished) return;

    setFinished(true);
    setStarted(false);

    const elapsed =
      startTime
        ? Math.max(
            1,
            Math.round(
              (Date.now() -
                startTime) /
                1000
            )
          )
        : level.duration -
          timeLeft;

    const wpm =
      calculateWPM(
        correct,
        elapsed
      );

    const accuracy =
      calculateAccuracy(
        input.length,
        correct
      );

    const stars =
      calculateStars(
        wpm,
        accuracy,
        level.targetWpm,
        level.targetAccuracy
      );

    const score =
      calculateScore(
        wpm,
        accuracy,
        bestCombo
      );

    const result = {
      id:
        crypto.randomUUID(),

      levelId:
        level.id,

      wpm,

      accuracy,

      errors,

      characters:
        input.length,

      correctCharacters:
        correct,

      duration:
        elapsed,

      stars,

      score,

      language,

      date:
        new Date().toISOString()
    };

    saveResult(result);

    if (stars > 0) {

      updateLevelProgress(
        level.id,
        stars,
        level.xp
      );
    }

    localStorage.setItem(
      "typo-last-result",
      JSON.stringify({
        ...result,
        levelTitle:
          level.title,
        targetWpm:
          level.targetWpm,
        targetAccuracy:
          level.targetAccuracy,
        passed:
          stars > 0
      })
    );

    router.push(
      "/result"
    );
  }

  const elapsed =
    startTime
      ? Math.max(
          1,
          Math.round(
            (Date.now() -
              startTime) /
              1000
          )
        )
      : 0;

  const wpm =
    calculateWPM(
      correct,
      elapsed
    );

  const accuracy =
    calculateAccuracy(
      input.length,
      correct
    );

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">

      {/* Header */}

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-violet-500">
            Level {level.id}
          </p>

          <h1 className="mt-2 text-3xl font-black">
            {level.title}
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            {level.description}
          </p>

        </div>

        <select
          value={language}
          onChange={e =>
            setLanguage(
              e.target.value as Language
            )
          }
          disabled={started}
          className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900"
        >
          <option value="english">
            English
          </option>

          <option value="bangla">
            বাংলা
          </option>
        </select>

      </div>

      {/* Stats */}

      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">

        <Stat
          icon={
            <Timer size={17} />
          }
          label="Time"
          value={`${timeLeft}s`}
        />

        <Stat
          icon={
            <Target size={17} />
          }
          label="WPM"
          value={wpm}
        />

        <Stat
          label="Accuracy"
          value={`${accuracy}%`}
        />

        <Stat
          icon={
            <Flame size={17} />
          }
          label="Combo"
          value={combo}
        />

      </div>

      {/* Target */}

      <div className="mb-4 rounded-2xl border border-violet-200 bg-violet-50 p-4 text-sm dark:border-violet-900/50 dark:bg-violet-950/20">

        <div className="flex flex-wrap gap-5">

          <span>
            Target:
            <b className="ml-1">
              {level.targetWpm} WPM
            </b>
          </span>

          <span>
            Accuracy:
            <b className="ml-1">
              {level.targetAccuracy}%
            </b>
          </span>

          <span>
            Time:
            <b className="ml-1">
              {level.duration}s
            </b>
          </span>

        </div>

      </div>

      {/* Typing area */}

      <div className="glow rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 md:p-8">

        <div className="mb-8 text-xl leading-10 tracking-wide md:text-2xl">

          {text
            .split("")
            .map(
              (
                character,
                index
              ) => {

                let className =
                  "text-zinc-400";

                if (
                  index <
                  input.length
                ) {

                  if (
                    input[index] ===
                    character
                  ) {

                    className =
                      "text-emerald-500";

                  } else {

                    className =
                      "rounded bg-red-500/10 text-red-500 underline";

                  }
                }

                if (
                  index ===
                  input.length
                ) {

                  className =
                    "rounded bg-violet-500/20 text-violet-600 dark:text-violet-300";

                }

                return (
                  <span
                    key={
                      index
                    }
                    className={
                      className
                    }
                  >
                    {character}
                  </span>
                );
              }
            )}

        </div>

        <textarea
          ref={
            textareaRef
          }
          value={input}
          onChange={
            handleInput
          }
          disabled={
            finished
          }
          autoFocus
          spellCheck={false}
          className="min-h-44 w-full resize-none rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-lg outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950"
          placeholder="Start typing..."
        />

        <div className="mt-5 flex items-center justify-between">

          <p className="text-sm text-zinc-500">
            Best combo:{" "}
            <b>
              {bestCombo}
            </b>
          </p>

          <button
            onClick={
              resetGame
            }
            className="flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
          >
            <RotateCcw
              size={16}
            />

            Restart
          </button>

        </div>

      </div>

    </div>
  );
}

function Stat({
  icon,
  label,
  value
}: {
  icon?: React.ReactNode;
  label: string;
  value: string | number;
}) {

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">

      <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">

        {icon}

        {label}

      </div>

      <p className="mt-2 text-2xl font-black">
        {value}
      </p>

    </div>
  );
}