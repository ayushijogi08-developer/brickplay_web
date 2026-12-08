import { getStatusBadgeClasses, getStatusLabel } from "@/lib/projects";
import type { ProjectStatus } from "@/types/project";

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const styles = getStatusBadgeClasses(status);

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider",
        styles.badge,
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "h-1.5 w-1.5 rounded-full",
          styles.dot,
          status === "ongoing" ? "animate-pulse" : "",
        ].join(" ")}
      />
      <span>{getStatusLabel(status)}</span>
    </span>
  );
}
