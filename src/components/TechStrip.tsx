import {
  siCloudflare,
  siReact,
  siRust,
  siSqlite,
  siSvelte,
  siSwift,
  siTauri,
  siTypescript,
} from "simple-icons";

const STACK_LOGOS = [
  siRust,
  siTauri,
  siSwift,
  siTypescript,
  siCloudflare,
  siSqlite,
  siReact,
  siSvelte,
];

export function TechStrip() {
  return (
    <section
      aria-label="Core Technologies"
      className="border-y border-zinc-200/80 bg-zinc-100/50 py-8 dark:border-zinc-800/80 dark:bg-zinc-900/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 items-center justify-items-center gap-y-6 sm:grid-cols-8">
          {STACK_LOGOS.map((icon) => (
            <div
              key={icon.slug}
              title={icon.title}
              className="flex items-center justify-center text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <svg
                role="img"
                aria-label={icon.title}
                viewBox="0 0 24 24"
                className="h-6 w-6 fill-current"
              >
                <path d={icon.path} />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
