import Navbar from "@/components/Navbar";
import TypingGame from "@/components/TypingGame";
import { levels } from "@/data/levels";

type Props = {
  params: Promise<{
    level: string;
  }>;
};

export default async function LevelPage({
  params
}: Props) {

  const { level } =
    await params;

  const levelId =
    Number(level);

  const selectedLevel =
    levels.find(
      item =>
        item.id === levelId
    );

  if (!selectedLevel) {

    return (
      <main className="min-h-screen p-10">
        <h1 className="text-3xl font-bold">
          Level not found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen">

      <Navbar />

      <TypingGame
        level={
          selectedLevel
        }
      />

    </main>
  );
}