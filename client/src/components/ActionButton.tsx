import { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import clsx from "clsx";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  isLoading?: boolean;
  children: ReactNode;
}

export function ActionButton({ 
  variant = "primary", 
  isLoading, 
  children, 
  className,
  disabled,
  ...props 
}: ActionButtonProps) {
  
  const baseStyles = "relative px-6 py-3 font-display font-bold tracking-wide uppercase transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 group";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg border-2 border-transparent hover:border-primary/20",
    secondary: "bg-transparent border-2 border-primary/40 text-primary hover:bg-primary/5 hover:border-primary",
    danger: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg",
    ghost: "bg-transparent text-primary/80 hover:text-primary hover:bg-primary/5",
  };

  return (
    <button 
      className={clsx(baseStyles, variants[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Button Content */}
      <span className={clsx("relative z-10 flex items-center gap-2", isLoading && "invisible")}>
        {children}
      </span>

      {/* Loading Spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin" />
        </div>
      )}

      {/* Decorative Ink Splatter Effect on Hover (Pseudo-element handled by simple CSS classes here) */}
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </button>
  );
}
