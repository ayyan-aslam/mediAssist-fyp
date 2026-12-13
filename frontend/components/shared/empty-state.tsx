import type { LucideIcon } from "lucide-react";
import { SketchArrow, SketchNote } from "@/components/marketing/sketch";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

// Shown inside a panel or card when there is nothing to list yet.
export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center px-6 py-14 text-center", className)}>
      <div className="mb-5 flex size-14 items-center justify-center neu-raised rounded-full text-periwinkle">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <h3 className="text-lg font-semibold tracking-[-0.02em]">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm leading-relaxed text-muted-foreground">{description}</p>}
      {action && (
        <div className="relative mt-6">
          {/* A hand-drawn pointer to the next step. Decorative; the button names the action. */}
          <div aria-hidden="true" className="absolute right-full bottom-1/2 mr-2 hidden items-end text-periwinkle sm:flex">
            <SketchNote className="mb-6 -rotate-6 text-[1.35rem]">start here</SketchNote>
            <SketchArrow direction="down-right" className="h-12 w-16" delay={0.3} />
          </div>
          {action}
        </div>
      )}
    </div>
  );
}
