type Props = {
    icon: string;
    title: string;
    description: string;
    unlocked: boolean;
  };
  
  export default function AchievementCard({
    icon,
    title,
    description,
    unlocked
  }: Props) {
  
    return (
      <div
        className={`rounded-3xl border p-6 transition ${
          unlocked
            ? "border-violet-200 bg-violet-50 dark:border-violet-900 dark:bg-violet-950/20"
            : "border-zinc-200 opacity-50 dark:border-zinc-800"
        }`}
      >
  
        <div className="text-4xl">
          {icon}
        </div>
  
        <h3 className="mt-4 font-bold">
          {title}
        </h3>
  
        <p className="mt-2 text-sm text-zinc-500">
          {description}
        </p>
  
        <p className="mt-4 text-xs font-bold uppercase tracking-widest">
          {unlocked
            ? "Unlocked"
            : "Locked"}
        </p>
  
      </div>
    );
  }