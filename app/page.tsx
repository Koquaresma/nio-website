import Link from "next/link";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
      <section className="py-16 sm:py-24">
        <h1 className="text-[clamp(56px,12vw,168px)] font-light leading-[0.9] tracking-[0.12em]">NIO</h1>
        <p className="mt-6 max-w-xl text-lg font-light text-mute">
          Architecture, interior and furniture design. A selection of projects from Tehran to the Netherlands.
        </p>
      </section>

      <section aria-label="Projects" className="grid grid-cols-1 gap-x-6 gap-y-12 pb-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
            <div className="aspect-[4/3] overflow-hidden bg-line/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/projects/${p.slug}/1.jpg`}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <h2 className="text-base font-medium">{p.title}</h2>
              {p.year && <span className="shrink-0 text-sm text-mute">{p.year}</span>}
            </div>
            <p className="text-sm text-mute">{p.subtitle}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
