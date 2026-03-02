import { ReactNode } from "react";
import { motion } from "framer-motion";

interface NarrativeCardProps {
  title?: string;
  children: ReactNode;
  variant?: "day" | "night" | "epic";
}

export function NarrativeCard({ title, children, variant = "day" }: NarrativeCardProps) {
  const variants = {
    day: "bg-[#F4F1E8] border-primary/30",
    night: "bg-[#2C3E50] text-white border-blue-300/30",
    epic: "bg-[#3E2723] text-orange-50 border-orange-500/30",
  };

  const textColors = {
    day: "text-foreground",
    night: "text-blue-50",
    epic: "text-orange-50",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative p-6 md:p-10 rounded-lg shadow-xl border-4 double-border overflow-hidden ${variants[variant]}`}
    >
      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-current opacity-50" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-current opacity-50" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-current opacity-50" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-current opacity-50" />

      {title && (
        <h2 className={`text-2xl md:text-3xl font-display font-bold mb-6 text-center border-b-2 border-current pb-4 opacity-90 ${textColors[variant]}`}>
          {title}
        </h2>
      )}
      
      <div className={`font-narrative text-lg md:text-xl leading-relaxed space-y-4 ${textColors[variant]}`}>
        {children}
      </div>
    </motion.div>
  );
}
