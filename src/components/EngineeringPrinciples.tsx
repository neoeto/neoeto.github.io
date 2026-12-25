import { Cloud, Cpu, HardDrives, ShieldCheck } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { PRINCIPLES, UI_COPY, type EngineeringPrinciple, type Locale } from "../data/projects";

interface EngineeringPrinciplesProps {
  locale: Locale;
}

function PrincipleIcon({ icon }: { icon: EngineeringPrinciple["icon"] }) {
  switch (icon) {
    case "hard-drives":
      return <HardDrives size={22} weight="regular" />;
    case "cpu":
      return <Cpu size={22} weight="regular" />;
    case "shield-check":
      return <ShieldCheck size={22} weight="regular" />;
    case "cloud":
      return <Cloud size={22} weight="regular" />;
  }
}

export function EngineeringPrinciples({ locale }: EngineeringPrinciplesProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="principles"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
          {UI_COPY.principles.eyebrow[locale]}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {UI_COPY.principles.title[locale]}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {UI_COPY.principles.subtitle[locale]}
        </p>
      </div>

      {/* Open editorial 2x2 layout without boxed cards */}
      <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-zinc-200/90 pt-10 md:grid-cols-2 dark:border-zinc-800/90">
        {PRINCIPLES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex flex-col gap-3"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]">
              <PrincipleIcon icon={item.icon} />
            </div>

            <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {item.title[locale]}
            </h3>

            <p className="max-w-[54ch] text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {item.description[locale]}
            </p>

            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {item.examples.join(" / ")}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
