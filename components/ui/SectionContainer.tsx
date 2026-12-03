import React from "react";
import { cn } from "@/lib/utils";

type SectionBackground = "light" | "white" | "dark" | "primary";
type SectionWidth = "sm" | "md" | "lg" | "xl" | "full";

export interface SectionContainerProps
  extends React.HTMLAttributes<HTMLElement> {
  background?: SectionBackground;
  width?: SectionWidth;
}

const backgroundStyles: Record<SectionBackground, string> = {
  light: "bg-background",
  white: "bg-surface",
  dark: "bg-primary text-on-primary",
  primary: "bg-primary text-on-primary",
};

const widthStyles: Record<SectionWidth, string> = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
};

const SectionContainer = ({
  background = "light",
  width = "xl",
  className,
  children,
  ...props
}: SectionContainerProps) => {
  return (
    <section
      className={cn(
        "relative w-full py-20 lg:py-28",
        backgroundStyles[background],
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "container mx-auto px-5 sm:px-8 lg:px-12",
          width !== "full" && widthStyles[width]
        )}
      >
        {children}
      </div>
    </section>
  );
};

export default SectionContainer;