import { ArrowRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { ResumeButton } from "./ResumeButton";

const focus = [
  ["Backend", "C#, .NET, ASP.NET Core"],
  ["Databases", "SQL Server, Azure SQL"],
  ["Cloud", "Microsoft Azure"],
  ["AI", "RAG, LangGraph, Azure OpenAI"],
];

export function Hero({ resume }: { resume: string | null }) {
  return (
    <div className="hero-glow">
      <div className="container-page grid gap-14 py-20 md:py-28 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="rise">
          <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="text-accent">{profile.title} at {profile.company}</span>
            <span className="flex items-center gap-1"><MapPin size={14} aria-hidden /> {profile.location}</span>
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Building scalable software. <span className="text-muted">Engineering better solutions.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            I&apos;m {profile.firstName}, a Software Engineer focused on backend engineering, enterprise applications, cloud technologies, and AI-powered solutions.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">View My Work <ArrowRight size={16} aria-hidden /></a>
            <ResumeButton url={resume} />
            <a href="#contact" className="btn"><Mail size={16} aria-hidden /> Contact Me</a>
          </div>
        </div>
        <div className="card rise p-6" style={{ animationDelay: "0.15s" }}>
          <h2 className="font-medium">What I work with</h2>
          <dl className="mt-2 divide-y divide-line">
            {focus.map(([area, tools]) => (
              <div key={area} className="py-4 last:pb-0">
                <dt className="text-sm text-accent">{area}</dt>
                <dd className="mt-1">{tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
