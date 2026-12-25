import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { PROJECTS, UI_COPY, type Locale, type ProjectItem } from "../data/projects";
import { AppIcon } from "./AppIcon";

interface HeroProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

export function Hero({ locale, onSelectProject }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const harborProject = PROJECTS.find((p) => p.id === "harbor") ?? PROJECTS[0];

  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-7xl items-center px-4 pb-12 pt-10 sm:px-6 md:pt-14 lg:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
            {UI_COPY.hero.eyebrow[locale]}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight leading-[1.08] text-zinc-950 sm:text-5xl lg:text-[3.5rem] dark:text-zinc-50">
            {UI_COPY.hero.headline[locale]}
          </h1>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {UI_COPY.hero.subtext[locale]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white shadow-sm shadow-[#2563EB]/20 transition-all hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:text-zinc-950 dark:hover:bg-[#60A5FA]"
            >
              <span>{UI_COPY.hero.primaryCta[locale]}</span>
              <ArrowDownRight size={16} weight="regular" />
            </a>

            <a
              href="https://github.com/neoeto"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-900 transition-all hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/80"
            >
              <span>{UI_COPY.hero.secondaryCta[locale]}</span>
              <ArrowUpRight size={16} weight="regular" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <button
            type="button"
            onClick={() => onSelectProject(harborProject)}
            className="group block w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100 text-left shadow-xl shadow-zinc-900/5 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40"
          >
            <img
              src="/assets/media/harbor-tasks.png"
              alt={
                locale === "zh"
                  ? "渡口 Harbor 桌面客户端实时同步任务界面截图"
                  : "Harbor desktop client file sync interface screenshot"
              }
              width={1440}
              height={900}
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </button>

          <div className="mt-4 flex flex-col gap-3">
            <div
              className="flex flex-wrap items-center gap-2.5"
              aria-label={locale === "zh" ? "快速预览 8 个项目" : "Quick access to all eight projects"}
            >
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  title={project.name[locale]}
                  aria-label={project.name[locale]}
                  className="rounded-[24%] p-0.5 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:scale-[0.96]"
                >
                  <AppIcon project={project} size="sm" />
                </button>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {UI_COPY.hero.frameCaption[locale]}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
