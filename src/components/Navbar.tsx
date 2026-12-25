import { useState } from "react";
import { GithubLogo, List, Moon, Sun, Translate, X } from "@phosphor-icons/react";
import { Z_INDEX } from "../constants/layers";
import { UI_COPY, type Locale } from "../data/projects";

interface NavbarProps {
  locale: Locale;
  theme: "light" | "dark";
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

export function Navbar({
  locale,
  theme,
  onToggleLocale,
  onToggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#featured", label: UI_COPY.nav.featured[locale] },
    { href: "#projects", label: UI_COPY.nav.projects[locale] },
    { href: "#principles", label: UI_COPY.nav.principles[locale] },
  ];

  return (
    <header
      style={{ zIndex: Z_INDEX.header }}
      className="nav-surface sticky top-0 h-16 w-full border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-900 transition-opacity hover:opacity-80 dark:text-zinc-100"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB] font-mono text-xs font-semibold text-white dark:bg-[#3B82F6]">
            ne
          </span>
          <span>neoeto</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={UI_COPY.nav.toggleLang[locale]}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white/80 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Translate size={15} weight="regular" />
            <span className="font-mono">{locale === "zh" ? "EN" : "中文"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={UI_COPY.nav.toggleTheme[locale]}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            {theme === "dark" ? (
              <Sun size={17} weight="regular" />
            ) : (
              <Moon size={17} weight="regular" />
            )}
          </button>

          <a
            href="https://github.com/neoeto"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 active:scale-[0.98] sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <GithubLogo size={17} weight="regular" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white/80 text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
          >
            {menuOpen ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-b border-zinc-200 bg-[#FAFAFA] px-4 py-3 md:hidden dark:border-zinc-800 dark:bg-[#0B0D10]">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
