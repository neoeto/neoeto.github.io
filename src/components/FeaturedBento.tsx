import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { PROJECTS, UI_COPY, type Locale, type ProjectItem } from "../data/projects";
import { AppIcon } from "./AppIcon";

interface FeaturedBentoProps {
  locale: Locale;
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedBento({ locale, onSelectProject }: FeaturedBentoProps) {
  const reduceMotion = useReducedMotion();
  const entangle = PROJECTS.find((p) => p.id === "computer-entangle")!;
  const gitman = PROJECTS.find((p) => p.id === "gitman")!;
  const harbor = PROJECTS.find((p) => p.id === "harbor")!;

  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {UI_COPY.featured.title[locale]}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {UI_COPY.featured.subtitle[locale]}
        </p>
      </div>

      {/* Exact 3-cell asymmetric bento for 3 flagship projects */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Cell 1: Computer Entangle */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-colors hover:border-[#2563EB]/40 lg:col-span-7 dark:border-zinc-800 dark:bg-[#12151B] dark:hover:border-[#3B82F6]/50"
        >
          <div className="overflow-hidden border-b border-zinc-200/80 bg-zinc-900 dark:border-zinc-800/80">
            <img
              src={entangle.previewImage}
              alt={entangle.previewAlt?.[locale] ?? entangle.name[locale]}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <AppIcon project={entangle} size="md" />
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {entangle.name[locale]}
                    </h3>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {entangle.platforms.join(" / ")}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {entangle.summary[locale]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/80">
              <div className="flex flex-wrap gap-2">
                {entangle.primaryStack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(entangle)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] active:scale-[0.98] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
              >
                <span>{UI_COPY.featured.inspect[locale]}</span>
                <ArrowUpRight size={15} weight="regular" />
              </button>
            </div>
          </div>
        </motion.article>

        {/* Cell 2: GitMan */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100/70 transition-colors hover:border-[#2563EB]/40 lg:col-span-5 dark:border-zinc-800 dark:bg-[#10141C] dark:hover:border-[#3B82F6]/50"
        >
          <div className="overflow-hidden border-b border-zinc-200/80 bg-zinc-800 dark:border-zinc-800/80">
            <img
              src={gitman.previewImage}
              alt={gitman.previewAlt?.[locale] ?? gitman.name[locale]}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <div className="flex items-center gap-3.5">
                <AppIcon project={gitman} size="md" />
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {gitman.name[locale]}
                  </h3>
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {gitman.platforms.join(" / ")}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {gitman.summary[locale]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/80">
              <div className="flex flex-wrap gap-2">
                {gitman.primaryStack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 ring-1 ring-zinc-200/80 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(gitman)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] active:scale-[0.98] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
              >
                <span>{UI_COPY.featured.inspect[locale]}</span>
                <ArrowUpRight size={15} weight="regular" />
              </button>
            </div>
          </div>
        </motion.article>

        {/* Cell 3: Harbor (Wide horizontal showcase with real app screenshot) */}
        <motion.article
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-colors hover:border-[#2563EB]/40 lg:col-span-12 lg:grid-cols-12 dark:border-zinc-800 dark:bg-[#12151B] dark:hover:border-[#3B82F6]/50"
        >
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3.5">
                <AppIcon project={harbor} size="md" />
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {harbor.name[locale]}
                  </h3>
                  <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {harbor.platforms.join(" / ")}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                {harbor.summary[locale]}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {harbor.architecture[locale]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/80">
              <div className="flex flex-wrap gap-2">
                {harbor.primaryStack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(harbor)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] active:scale-[0.98] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
              >
                <span>{UI_COPY.featured.inspect[locale]}</span>
                <ArrowUpRight size={15} weight="regular" />
              </button>
            </div>
          </div>

          <div className="border-t border-zinc-200/80 bg-zinc-100 p-4 sm:p-6 lg:col-span-7 lg:border-l lg:border-t-0 dark:border-zinc-800/80 dark:bg-[#0D1016]">
            <div className="overflow-hidden rounded-xl border border-zinc-200/90 shadow-md shadow-zinc-900/5 dark:border-zinc-800 dark:shadow-black/30">
              <img
                src={harbor.previewImage}
                alt={harbor.previewAlt?.[locale] ?? harbor.name[locale]}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
