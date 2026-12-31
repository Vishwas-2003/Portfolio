import Link from "next/link";
import { ArrowRight, Award, Bug, ClipboardCheck, Code2, ExternalLink, GraduationCap, MessagesSquare, PenTool, Repeat, Users, UserCheck } from "lucide-react";
import { profile } from "@/data/profile";
import { roles } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import { certifications, education } from "@/data/education";
import { asset } from "@/lib/site";
import { tones } from "@/lib/tones";
import { Section } from "./Section";
import { Timeline } from "./Timeline";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Backend first, with the whole feature in view">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="reveal space-y-4 text-lg text-muted">
          <p>I&apos;m a performance-focused software engineer with nearly two years of experience building enterprise applications. I started on the backend with C#, .NET and SQL Server, and that is still where I&apos;m strongest.</p>
          <p>Project work took me into REST API design, database optimization, multi-tenant architecture, cloud integration and tracking down difficult production issues. I&apos;ve also built an enterprise AI assistant using RAG, LangGraph, Azure OpenAI and Azure AI Search.</p>
          <p>More recently I&apos;ve been mentoring junior developers, interviewing candidates, contributing to design decisions and owning more of what we deliver. I like understanding a hard problem properly, finding an efficient fix, and seeing it make a measurable difference.</p>
        </div>
        <dl className="card reveal grid content-start gap-5 p-6 text-sm">
          {[["Focus", "Backend engineering and .NET"], ["Also", "Azure and applied GenAI"], ["Currently", `${profile.title}, ${profile.company}`], ["Based in", profile.location]].map(([k, v]) => (
            <div key={k}><dt className="text-muted">{k}</dt><dd className="mt-1 text-base">{v}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function Journey() {
  return (
    <Section id="journey" eyebrow="Career journey" title="From exploring the cloud to owning delivery" intro="Select a stage to see where it took me.">
      <Timeline />
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Professional experience" title="What I've done in each role">
      <div className="space-y-4">
        {[...roles].reverse().map((r, i) => (
          <details key={r.id} open={i < 2} className="card reveal group p-6">
            <summary className="flex cursor-pointer list-none flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-medium">{r.title} <span className="text-muted">· {r.org}</span></h3>
              <span className="font-mono text-xs text-accent">{r.period} <span aria-hidden className="ml-2 group-open:hidden">+</span><span aria-hidden className="ml-2 hidden group-open:inline">−</span></span>
            </summary>
            <ul className="mt-5 grid gap-2 text-muted">
              {r.points.map((p) => <li key={p} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />{p}</li>)}
            </ul>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Featured projects" title="Engineering stories" intro="Each case study covers the problem, my part in it and how it was solved.">
      <ul className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.slug} className={`reveal ${i === 0 ? "md:col-span-2" : ""}`}>
            <article className="card relative flex h-full flex-col p-6 transition-colors hover:border-accent md:p-8">
              <p className="font-mono text-xs uppercase tracking-wider" style={{ color: tones[p.tone] }}>{i === 0 ? "Flagship · " : ""}{p.category}</p>
              <h3 className={`mt-3 font-semibold tracking-tight ${i === 0 ? "text-3xl" : "text-xl"}`}>{p.title}</h3>
              <p className="mt-3 text-muted">{p.summary}</p>
              {p.status && <p className="mt-3 text-xs text-amber-300">{p.status}</p>}
              <p className="mt-5 border-l-2 pl-4" style={{ borderColor: tones[p.tone] }}>{p.highlight}</p>
              <ul aria-label="Technology stack" className="mt-5 flex flex-wrap gap-2">
                {p.stack.slice(0, i === 0 ? 10 : 5).map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
              <Link href={`/projects/${p.slug}/`} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent after:absolute after:inset-0">
                View details<span className="sr-only"> of {p.title}</span> <ArrowRight size={15} aria-hidden />
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="Technical expertise" title="The stack, grouped by the job it does" intro="Backend and databases are my core. The rest supports shipping complete features.">
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <li key={g.name} className={`card reveal p-6 ${g.core ? "border-accent/50" : ""}`}>
            <h3 className="font-medium">{g.name} {g.core && <span className="ml-1 font-mono text-xs text-accent">core</span>}</h3>
            <p className="mt-2 text-sm text-muted">{g.note}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Engineering achievements" title="Making re-evaluation fast enough to stay in flow">
      <div className="card reveal grid gap-10 border-accent/50 p-6 md:p-10 lg:grid-cols-2">
        <div>
          <p className="text-7xl font-semibold tracking-tighter text-accent md:text-8xl">97%</p>
          <p className="mt-2 text-xl">less time to re-evaluate data across a project</p>
          <div className="mt-8 space-y-4 text-sm">
            <div><p className="mb-1 flex justify-between"><span>Before</span><span className="text-muted">8–9 minutes</span></p><div className="h-3 rounded bg-slate-600" /></div>
            <div><p className="mb-1 flex justify-between"><span>After</span><span className="text-accent">under 15 seconds</span></p><div className="h-3 w-[3%] rounded bg-accent" /></div>
          </div>
        </div>
        <ol className="space-y-5">
          {[["Trimmed what was loaded", "Removed unnecessary Entity Framework Core Include operations."], ["Fixed the query pattern", "Eliminated N+1 queries."], ["Stopped repeating work", "Cached formula and dependency resolution."]].map(([h, d], i) => (
            <li key={h} className="flex gap-4">
              <span className="font-mono text-accent">0{i + 1}</span>
              <span><span className="block font-medium">{h}</span><span className="text-muted">{d}</span></span>
            </li>
          ))}
        </ol>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[["30+", "features delivered"], ["95%", "sprint completion rate"], ["3", "active tenants supported"], ["1,000+", "estimation operations monthly"]].map(([v, l]) => (
          <div key={l} className="card reveal flex flex-col-reverse p-6"><dt className="text-sm text-muted">{l}</dt><dd className="text-3xl font-semibold">{v}</dd></div>
        ))}
      </dl>
    </Section>
  );
}

const leadership = [
  [Users, "Mentoring", "Guiding 3+ junior developers through code reviews, debugging and knowledge sharing."],
  [UserCheck, "Interviewing", "Conducted 10+ technical interviews for .NET candidates."],
  [ClipboardCheck, "Code review", "Giving technical feedback that improves code quality."],
  [Bug, "Production issues", "Debugging and resolving complex problems."],
  [PenTool, "Technical design", "Contributing to design decisions and backend problem solving."],
  [MessagesSquare, "Client conversations", "Taking part in demonstrations and requirement discussions."],
  [Code2, "Collaboration", "Working across functions to get features delivered."],
  [Repeat, "Agile delivery", "Planning and finishing work sprint by sprint."],
] as const;

export function Leadership() {
  return (
    <Section id="leadership" eyebrow="Leadership and contributions" title="Growing responsibility beyond my own code" intro="Not a management role: these are the ways my work now reaches the rest of the team.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {leadership.map(([Icon, title, text]) => (
          <li key={title} className="card reveal p-6">
            <Icon size={20} className="text-accent" aria-hidden />
            <h3 className="mt-4 font-medium">{title}</h3>
            <p className="mt-2 text-sm text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="Education and certifications" title="Foundations">
      <div className="card reveal flex flex-wrap items-center justify-between gap-6 p-6 md:p-8">
        <div className="flex gap-4">
          <GraduationCap className="mt-1 shrink-0 text-accent" aria-hidden />
          <div>
            <h3 className="text-xl font-medium">{education.degree}</h3>
            <p className="text-muted">{education.institution}</p>
            <p className="text-sm text-muted">{education.university} · {education.duration}</p>
          </div>
        </div>
        <p className="text-right"><span className="block text-4xl font-semibold">{education.cgpa}</span><span className="text-sm text-muted">CGPA</span></p>
      </div>
      <h3 className="mb-4 mt-12 text-lg font-medium">Certifications and achievements</h3>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.name} className="card reveal flex flex-col p-6">
            {c.image
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={asset(c.image)} alt={`Certificate: ${c.name}`} loading="lazy" className="mb-4 aspect-[4/3] w-full rounded-lg object-cover" />
              : <Award size={20} className="text-accent" aria-hidden />}
            <h4 className="mt-4 font-medium">{c.name}</h4>
            <p className="mt-1 text-sm text-muted">{c.issuer}{c.note ? ` · ${c.note}` : ""}</p>
            {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm text-accent">View credential <ExternalLink size={13} aria-hidden /></a>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
