import { Heart, Zap, Lightbulb, Feather } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface StatDisplayProps {
  label: string;
  value: number;
  max?: number;
  icon: "health" | "energy" | "inspiration" | "glory";
  color?: string;
}

export function StatDisplay({ label, value, max = 100, icon, color }: StatDisplayProps) {
  const getIcon = (isNight: boolean) => {
    const iconClass = isNight ? "w-5 h-5 text-amber-400 fill-amber-400/10" : "w-5 h-5 text-amber-600 fill-amber-600/20";
    switch (icon) {
      case "health": return <Heart className={clsx("w-5 h-5", isNight ? "text-red-400 fill-red-400/10" : "text-red-700 fill-red-700/20")} />;
      case "energy": return <Zap className={iconClass} />;
      case "inspiration": return <Lightbulb className={isNight ? "w-5 h-5 text-yellow-300 fill-yellow-300/10" : "w-5 h-5 text-yellow-600 fill-yellow-600/20"} />;
      case "glory": return <Feather className={isNight ? "w-5 h-5 text-purple-400 fill-purple-400/10" : "w-5 h-5 text-purple-700 fill-purple-700/20"} />;
    }
  };

  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="flex flex-col gap-1 w-full sm:w-auto sm:flex-1 p-3 parchment-border rounded bg-background/80 dark:bg-slate-800/60 dark:border-slate-700 shadow-sm transition-colors">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          {getIcon(document.body.classList.contains('dark') || window.location.pathname.includes('night') || document.querySelector('.bg-\\[\\#1a2634\\]') !== null)}
          <span className="font-display font-bold text-sm text-primary dark:text-amber-400 uppercase tracking-wider">{label}</span>
        </div>
        <span className="font-mono text-sm font-bold dark:text-slate-100">{value}{max !== 1000 ? `/${max}` : ''}</span>
      </div>
      
      {/* Progress Bar Container */}
      <div className="h-2 w-full bg-primary/10 dark:bg-slate-800 rounded-full overflow-hidden border border-primary/20 dark:border-slate-700">
        <motion.div 
          className={clsx("h-full rounded-full", color || "bg-primary")}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
