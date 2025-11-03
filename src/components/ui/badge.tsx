// src/components/ui/badge.tsx
import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "secondary" | "destructive";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  const styles =
    variant === "destructive"
      ? "bg-destructive text-destructive-foreground"
      : variant === "secondary"
      ? "bg-secondary text-secondary-foreground"
      : "bg-primary/10 text-primary";
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-medium",
        styles,
        className
      )}
    />
  );
}
