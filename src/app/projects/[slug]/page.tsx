import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { tones } from "@/lib/tones";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="mb-5 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const color = tones[p.tone];

  return (
    <article className="container-page max-w-4xl py-14">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"><ArrowLeft size={15} aria-hidden /> All projects</Link>
      <header className="rise py-10">
        <p className="font-mono text-xs uppercase tracking-wider" style={{ color }}>{p.category}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{p.title}</h1>
        <p className="mt-5 text-lg text-muted">{p.overview}</p>
        {p.status && <p className="mt-4 text-sm text-amber-300">{p.status}</p>}
      </header>

      {p.results.length > 0 && (
        <Block title="Measurable results">
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {p.results.map((r) => (
              <div key={r.label} className="card flex flex-col-reverse p-5"><dt className="text-sm text-muted">{r.label}</dt><dd className="text-3xl font-semibold" style={{ color }}>{r.value}</dd></div>
            ))}
          </dl>
        </Block>
      )}

      <Block title="Business problem"><p className="text-muted">{p.problem}</p></Block>

      <Block title="My role and contributions">
        <ul className="list-disc space-y-2 pl-5 text-muted">{p.role.map((r) => <li key={r}>{r}</li>)}</ul>
      </Block>

      <Block title={p.diagram.title}>
        <figure className="card p-5">
          <ol className="space-y-3">
            {p.diagram.layers.map((layer) => (
              <li key={layer.label} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:items-center">
                <span className="font-mono text-xs text-muted">{layer.label}</span>
                <ul className="flex flex-wrap gap-2">
                  {layer.nodes.map((n) => <li key={n} className="min-w-32 flex-1 rounded-lg border bg-bg px-3 py-3 text-center text-sm" style={{ borderColor: `${color}66` }}>{n}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <figcaption className="mt-4 text-xs text-muted">Conceptual illustration, not a screenshot or the production design.</figcaption>
        </figure>
      </Block>

      {p.challenges.length > 0 && (
        <Block title="Engineering challenges and solutions">
          <ul className="space-y-4">
            {p.challenges.map((c) => (
              <li key={c.challenge} className="card p-5">
                <h3 className="font-medium">{c.challenge}</h3>
                <p className="mt-2 text-muted">{c.solution}</p>
              </li>
            ))}
          </ul>
        </Block>
      )}

      <Block title="Technology stack">
        <ul className="flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
      </Block>

      <nav aria-label="Project" className="flex flex-wrap justify-between gap-4 border-t border-line pt-8">
        <Link href="/#contact" className="btn">Contact me</Link>
        <Link href={`/projects/${next.slug}/`} className="btn">Next: {next.title} <ArrowRight size={15} aria-hidden /></Link>
      </nav>
    </article>
  );
}
