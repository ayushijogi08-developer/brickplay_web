"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { getStatusBadgeClasses } from "@/lib/projects";
import type { ProjectStatus } from "@/types/project";

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const { t } = useLocale();
  const styles = getStatusBadgeClasses(status);

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-[3px] border px-3 py-1 text-[13px] font-semibold tracking-wide backdrop-blur-sm",
        styles.badge,
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "h-2 w-2 rounded-full",
          styles.dot,
          status === "ongoing" ? "animate-pulse" : "",
        ].join(" ")}
      />
      <span>{t.status[status]}</span>
    </span>
  );
}
