import { Contact, Resume } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { About, Achievements, Education, Experience, Expertise, Journey, Leadership, Projects } from "@/components/Sections";
import { resumeUrl } from "@/lib/resume";

export default function Home() {
  const resume = resumeUrl();
  return (
    <>
      <Hero resume={resume} />
      <About />
      <Journey />
      <Experience />
      <Projects />
      <Expertise />
      <Achievements />
      <Leadership />
      <Education />
      <Resume url={resume} />
      <Contact />
    </>
  );
}
