import { ArrowUpRight } from "@phosphor-icons/react";
import { UI_COPY, type Locale } from "../data/projects";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-100/50 py-12 dark:border-zinc-800/80 dark:bg-[#0D1015]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] font-mono text-xs font-semibold text-white dark:bg-[#3B82F6]">
              ne
            </span>
            <span>neoeto</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {UI_COPY.footer.bio[locale]}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="flex items-center gap-5 text-sm font-medium">
            <a
              href="https://github.com/neoeto"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-[#2563EB] dark:text-zinc-300 dark:hover:text-[#60A5FA]"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} weight="regular" />
            </a>
            <a
              href="https://gitee.com/neolong88"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-[#2563EB] dark:text-zinc-300 dark:hover:text-[#60A5FA]"
            >
              <span>Gitee</span>
              <ArrowUpRight size={14} weight="regular" />
            </a>
          </div>

          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {UI_COPY.footer.rights[locale]}
          </p>
        </div>
      </div>
    </footer>
  );
}
