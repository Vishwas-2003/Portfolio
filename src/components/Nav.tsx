"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const items = [
  ["About", "about"], ["Journey", "journey"], ["Experience", "experience"], ["Projects", "projects"],
  ["Skills", "expertise"], ["Leadership", "leadership"], ["Education", "education"], ["Contact", "contact"],
];

export function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight"><Logo />{name}</Link>
        <button type="button" className="p-2 lg:hidden" aria-expanded={open} aria-controls="nav-list"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <ul id="nav-list" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col border-b border-line bg-bg p-5 lg:static lg:flex lg:flex-row lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}>
          {items.map(([label, id]) => (
            <li key={id}>
              <Link href={`/#${id}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted transition-colors hover:text-ink">{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
