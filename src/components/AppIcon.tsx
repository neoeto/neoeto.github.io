import { CloudArrowUp } from "@phosphor-icons/react";
import type { ProjectItem } from "../data/projects";

interface AppIconProps {
  project: ProjectItem;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "h-10 w-10",
  md: "h-12 w-12",
  lg: "h-14 w-14",
} as const;

export function AppIcon({ project, size = "md" }: AppIconProps) {
  const dim = SIZE_CLASSES[size];

  if (project.icon) {
    return (
      <img
        src={project.icon}
        alt={project.name.en}
        loading="lazy"
        decoding="async"
        className={`${dim} shrink-0 rounded-[22%] object-cover ring-1 ring-zinc-900/10 dark:ring-white/10`}
      />
    );
  }

  return (
    <div
      className={`${dim} flex shrink-0 items-center justify-center rounded-[22%] bg-[#2563EB]/10 text-[#2563EB] ring-1 ring-[#2563EB]/25 dark:bg-[#3B82F6]/15 dark:text-[#60A5FA] dark:ring-[#60A5FA]/30`}
      aria-hidden="true"
    >
      <CloudArrowUp size={size === "lg" ? 28 : size === "md" ? 24 : 20} weight="regular" />
    </div>
  );
}
