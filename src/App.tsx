import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { EngineeringPrinciples } from "./components/EngineeringPrinciples";
import { FeaturedBento } from "./components/FeaturedBento";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProjectDirectory } from "./components/ProjectDirectory";
import { ProjectModal } from "./components/ProjectModal";
import { TechStrip } from "./components/TechStrip";
import type { Locale, ProjectItem } from "./data/projects";

function getInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem("neoeto-theme");
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "zh";
  const stored = window.localStorage.getItem("neoeto-locale");
  if (stored === "zh" || stored === "en") return stored;
  return "zh";
}

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    try {
      window.localStorage.setItem("neoeto-theme", theme);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    try {
      window.localStorage.setItem("neoeto-locale", locale);
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [locale]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#FAFAFA] text-[#18181B] dark:bg-[#0B0D10] dark:text-[#F4F4F5]">
        <Navbar
          locale={locale}
          theme={theme}
          onToggleLocale={() => setLocale((prev) => (prev === "zh" ? "en" : "zh"))}
          onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        />

        <main>
          <Hero locale={locale} onSelectProject={setSelectedProject} />
          <TechStrip />
          <FeaturedBento locale={locale} onSelectProject={setSelectedProject} />
          <ProjectDirectory locale={locale} onSelectProject={setSelectedProject} />
          <EngineeringPrinciples locale={locale} />
        </main>

        <Footer locale={locale} />

        <ProjectModal
          project={selectedProject}
          locale={locale}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
