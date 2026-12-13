"use client";

import { cn } from "@/lib/utils";

// A card lit by a soft spotlight that follows the pointer, optionally with a light beam running round its edge.
export function SpotlightCard({
  children,
  className,
  beam = false,
}: {
  children: React.ReactNode;
  className?: string;
  beam?: boolean;
}) {
  return (
    <div
      className={cn("spotlight", beam && "border-beam", className)}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
        event.currentTarget.style.setProperty("--spot", "1");
      }}
      onPointerLeave={(event) => event.currentTarget.style.setProperty("--spot", "0")}
    >
      {children}
    </div>
  );
}
