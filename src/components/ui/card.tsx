import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export function Card({ children, className, hover = false, glass = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        glass ? "glass" : "bg-white shadow-sm border border-gray-100",
        hover && "transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
