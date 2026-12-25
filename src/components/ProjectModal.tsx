import { useEffect } from "react";
import { ArrowUpRight, CheckCircle, DownloadSimple, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Z_INDEX } from "../constants/layers";
import { UI_COPY, type Locale, type ProjectItem } from "../data/projects";
import { AppIcon } from "./AppIcon";

interface ProjectModalProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectModal({ project, locale, onClose }: ProjectModalProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          style={{ zIndex: Z_INDEX.modalBackdrop }}
          className="fixed inset-0 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs"
          />

          <motion.div
            style={{ zIndex: Z_INDEX.modalContent }}
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 shadow-2xl sm:p-8 dark:border-zinc-800 dark:bg-[#12151B]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <AppIcon project={project} size="lg" />
                <div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
                  >
                    {project.name[locale]}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {project.slug}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={UI_COPY.modal.close[locale]}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                <X size={18} weight="regular" />
              </button>
            </div>

            <p className="mt-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.summary[locale]}
            </p>

            {project.id === "harbor" && (
              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                <img
                  src="/assets/media/harbor-tasks.png"
                  alt={project.name[locale]}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            )}

            <div className="mt-6 rounded-xl border border-zinc-200/90 bg-zinc-100/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
              <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-900 dark:text-zinc-100">
                {UI_COPY.modal.architecture[locale]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.architecture[locale]}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-900 dark:text-zinc-100">
                {UI_COPY.modal.highlights[locale]}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights[locale].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle
                      size={17}
                      weight="regular"
                      className="mt-0.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-zinc-200/80 pt-5 sm:grid-cols-2 dark:border-zinc-800">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-900 dark:text-zinc-100">
                  {UI_COPY.modal.stack[locale]}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.fullStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-zinc-200/70 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-900 dark:text-zinc-100">
                  {UI_COPY.modal.platforms[locale]}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] active:scale-[0.98] dark:bg-[#3B82F6] dark:text-zinc-950 dark:hover:bg-[#60A5FA]"
                  >
                    <span>{UI_COPY.modal.openRepo[locale]}</span>
                    <ArrowUpRight size={15} weight="regular" />
                  </a>
                )}

                {project.releasesUrl && (
                  <a
                    href={project.releasesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <DownloadSimple size={15} weight="regular" />
                    <span>{UI_COPY.modal.openReleases[locale]}</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center whitespace-nowrap rounded-lg px-3.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                {UI_COPY.modal.close[locale]}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
