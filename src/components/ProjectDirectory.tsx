import { useMemo, useState } from "react";
import { ArrowUpRight, MagnifyingGlass, SlidersHorizontal, X } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import {
  PROJECTS,
  UI_COPY,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "../data/projects";
import { AppIcon } from "./AppIcon";

interface ProjectDirectoryProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "all",
  "devtools",
  "networking",
  "productivity",
  "cloud",
];

export function ProjectDirectory({
  locale,
  onSelectProject,
}: ProjectDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      all: PROJECTS.length,
      devtools: 0,
      networking: 0,
      productivity: 0,
      cloud: 0,
    };
    for (const project of PROJECTS) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (activeCategory !== "all" && project.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        project.name.zh,
        project.name.en,
        project.slug,
        project.tagline.zh,
        project.tagline.en,
        ...project.fullStack,
        ...project.platforms,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, query]);

  return (
    <section
      id="projects"
      className="border-t border-zinc-200/80 bg-zinc-100/40 py-20 lg:py-24 dark:border-zinc-800/80 dark:bg-[#0E1116]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            {UI_COPY.directory.title[locale]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {UI_COPY.directory.subtitle[locale]}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="tablist"
            aria-label={locale === "zh" ? "项目分类筛选" : "Filter projects by category"}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-sm font-medium transition-colors active:scale-[0.98] ${
                    isActive
                      ? "text-white dark:text-zinc-950"
                      : "border border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-indicator"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6]"
                    />
                  )}
                  <span className="relative z-10">
                    {UI_COPY.directory.categories[category][locale]}
                  </span>
                  <span
                    className={`relative z-10 font-mono text-xs ${
                      isActive
                        ? "text-blue-100 dark:text-zinc-900/80"
                        : "text-zinc-400 dark:text-zinc-500"
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex w-full flex-col gap-2 lg:w-80">
            <label
              htmlFor="project-search"
              className="text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              {UI_COPY.directory.searchLabel[locale]}
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={16}
                weight="regular"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={UI_COPY.directory.searchPlaceholder[locale]}
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-9 text-sm text-zinc-950 placeholder:text-zinc-500 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-400 dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={locale === "zh" ? "清除搜索" : "Clear search"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  <X size={14} weight="regular" />
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-[#12151B]">
            <SlidersHorizontal
              size={28}
              weight="regular"
              className="text-zinc-400 dark:text-zinc-500"
            />
            <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {UI_COPY.directory.emptyTitle[locale]}
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
              {UI_COPY.directory.emptyBody[locale]}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setQuery("");
              }}
              className="mt-5 inline-flex h-10 items-center rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:text-zinc-950"
            >
              {UI_COPY.directory.resetFilter[locale]}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 transition-all hover:border-[#2563EB]/45 hover:shadow-lg hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-[#12151B] dark:hover:border-[#3B82F6]/50 dark:hover:shadow-black/30"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <AppIcon project={project} size="md" />
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                          {project.name[locale]}
                        </h3>
                        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          {project.slug}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                      {UI_COPY.directory.categories[project.category][locale]}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.tagline[locale]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.primaryStack.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/80">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {project.platforms.join(", ")}
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex h-8 items-center whitespace-nowrap rounded-lg bg-zinc-100 px-3 text-xs font-medium text-zinc-900 transition-colors hover:bg-[#2563EB] hover:text-white active:scale-[0.98] dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-[#3B82F6] dark:hover:text-zinc-950"
                    >
                      {UI_COPY.directory.detailsAction[locale]}
                    </button>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-zinc-600 transition-colors hover:text-[#2563EB] dark:text-zinc-400 dark:hover:text-[#60A5FA]"
                      >
                        <span>
                          {project.repoHost === "gitee"
                            ? UI_COPY.directory.repoGitee[locale]
                            : UI_COPY.directory.repoGithub[locale]}
                        </span>
                        <ArrowUpRight size={13} weight="regular" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {UI_COPY.directory.selfHosted[locale]}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
