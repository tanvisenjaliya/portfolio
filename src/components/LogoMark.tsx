import { INITIALS } from "@/data/site";

interface LogoMarkProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-10 w-10 text-base rounded-[25%]",
  md: "h-11 w-11 text-lg rounded-[25%]",
  lg: "h-24 w-24 sm:h-28 sm:w-28 text-4xl sm:text-[2.6rem] rounded-[25%]",
  xl: "h-24 w-24 sm:h-32 sm:w-32 lg:h-36 lg:w-36 text-3xl sm:text-4xl lg:text-5xl rounded-[25%]",
};

export function LogoMark({ size = "md", className = "" }: LogoMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-heading font-bold tracking-tight select-none shadow-sm ${SIZE_CLASSES[size]} ${className}`}
      style={{
        backgroundColor: "var(--primary)",
        color: "var(--logo-text)",
      }}
    >
      {INITIALS}
    </span>
  );
}
