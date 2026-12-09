import Link from "next/link";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <section className="max-w-2xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {profile.title}
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
          Hi, I&apos;m {profile.name}
        </h1>

        <p className="text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
          {profile.tagline}
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          >
            Contact Me
          </Link>
        </div>
      </section>

      <section className="mt-16 max-w-2xl border-t border-zinc-200 pt-10 dark:border-zinc-800">
        <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
          About
        </h2>
        <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-400">
          I specialize in designing and shipping full-stack web products from
          initial architecture to production deployment. My focus is on clean
          code, thoughtful user interfaces, and reliable backend services built
          with modern TypeScript tooling.
        </p>
      </section>
    </div>
  );
}
