import { existsSync } from "node:fs";
import { join } from "node:path";
import { profile } from "@/data/profile";
import { asset } from "./site";

/** Server only. Uses profile.resumeLink, else public/resume.pdf if present at build time. */
export const resumeUrl = () =>
  profile.resumeLink || (existsSync(join(process.cwd(), "public", "resume.pdf")) ? asset("resume.pdf") : null);
