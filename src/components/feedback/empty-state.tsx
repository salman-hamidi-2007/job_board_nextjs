import type { ReactNode } from "react";
import { InboxIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-14 text-center shadow-card",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-full bg-theme-light text-primary">
        {icon ?? <InboxIcon className="size-5" />}
      </div>
      <div className="space-y-1.5">
        <h2 className="text-base font-bold text-foreground">{title}</h2>
        {description ? (
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
