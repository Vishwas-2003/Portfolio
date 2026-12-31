import { Download } from "lucide-react";

export function ResumeButton({ url, className = "" }: { url: string | null; className?: string }) {
  if (!url)
    return (
      <span aria-disabled="true" className={`inline-flex items-center justify-center gap-2 rounded-[0.6rem] border border-dashed border-line px-[1.15rem] py-[0.7rem] text-sm text-muted ${className}`}>
        <Download size={16} aria-hidden /> Resume coming soon
      </span>
    );
  return (
    <a href={url} target="_blank" rel="noreferrer" className={`btn ${className}`}>
      <Download size={16} aria-hidden /> Download Resume
    </a>
  );
}
