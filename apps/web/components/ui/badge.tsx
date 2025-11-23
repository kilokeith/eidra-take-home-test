import { cn } from "@repo/ui/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function Badge({ children, onClick, className, style }: BadgeProps) {
  const Component = onClick ? "button" : "div";
  const classNames = cn(
    "px-3 py-2 transition-all duration-200 border border-stroke inline-flex items-center gap-2",
    onClick ? "rounded-lg cursor-pointer hover:shadow-sm" : "rounded-full",
    className,
  );

  return (
    <Component onClick={onClick} className={`text-body ${classNames}`} style={style}>
      {children}
    </Component>
  );
}
