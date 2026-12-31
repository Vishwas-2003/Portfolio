import { ExternalLink, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { ResumeButton } from "./ResumeButton";
import { Section } from "./Section";

export function Resume({ url }: { url: string | null }) {
  return (
    <section id="resume" aria-labelledby="resume-title" className="border-t border-line py-16">
      <div className="container-page">
        <div className="card reveal flex flex-wrap items-center justify-between gap-5 p-8">
          <div>
            <h2 id="resume-title" className="text-2xl font-semibold">Resume</h2>
            <p className="mt-1 text-muted">{url ? "The full picture on a page." : "It will be available here shortly. Email me for a copy in the meantime."}</p>
          </div>
          <ResumeButton url={url} />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const social = [["LinkedIn", profile.links.linkedin], ["GitHub", profile.links.github], ["LeetCode", profile.links.leetcode]].filter(([, url]) => url);
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk" intro="Whether it's a role, a backend problem or a question about something here, I'd be glad to hear from you.">
      <div className="grid gap-8 md:grid-cols-2">
        <ul className="space-y-4">
          <li><a className="flex items-center gap-3 break-all hover:text-accent" href={`mailto:${profile.email}`}><Mail size={18} className="shrink-0 text-accent" aria-hidden />{profile.email}</a></li>
          <li><a className="flex items-center gap-3 hover:text-accent" href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}><Phone size={18} className="text-accent" aria-hidden />{profile.phone}</a></li>
          {social.map(([label, url]) => (
            <li key={label}><a className="flex items-center gap-3 hover:text-accent" href={url} target="_blank" rel="noreferrer me"><ExternalLink size={18} className="text-accent" aria-hidden />{label}</a></li>
          ))}
        </ul>
        <ContactForm to={profile.email} />
      </div>
    </Section>
  );
}
