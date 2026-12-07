import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, imagesFor, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return { title: p?.title ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const imgs = imagesFor(p);
  const i = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="mx-auto max-w-[1400px] px-5 sm:px-10">
      <div className="pt-8">
        <Link href="/" className="text-sm text-mute hover:text-ink">
          ← All projects
        </Link>
      </div>

      <header className="grid gap-10 py-12 lg:grid-cols-[1fr_1.4fr] lg:py-16">
        <div>
          <p className="text-sm text-mute">
            {p.category}
            {p.year ? ` · ${p.year}` : ""}
          </p>
          <h1 className="mt-3 text-[clamp(36px,5vw,64px)] font-light leading-[1.05]">{p.title}</h1>
          <p className="mt-3 text-lg text-mute">{p.subtitle}</p>

          {p.facts && (
            <dl className="mt-10 border-t border-line">
              {p.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-2.5 text-sm">
                  <dt className="text-mute">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="space-y-5 text-[17px] font-light leading-relaxed lg:pt-9">
          {p.description.map((para, k) => (
            <p key={k}>{para}</p>
          ))}
        </div>
      </header>

      <section aria-label="Photos" className="grid gap-4 sm:grid-cols-2">
        {imgs.map((src, k) => (
          <figure
            key={src}
            className={`overflow-hidden ${k === 0 ? "sm:col-span-2" : ""} ${
              imgs.length === 2 || (imgs.length === 4 && k === 3) ? "sm:col-span-2" : ""
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${p.title} — image ${k + 1}`} loading={k === 0 ? "eager" : "lazy"} className="mx-auto block h-auto max-h-[88vh] w-auto max-w-full" />
          </figure>
        ))}
      </section>

      <nav className="mt-20 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
        <Link href={`/projects/${prev.slug}`} className="group">
          <span className="text-mute">Previous</span>
          <span className="block text-base group-hover:underline">{prev.title}</span>
        </Link>
        <Link href={`/projects/${next.slug}`} className="group text-right">
          <span className="text-mute">Next</span>
          <span className="block text-base group-hover:underline">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
