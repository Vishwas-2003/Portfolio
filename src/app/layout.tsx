import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Nav } from "@/components/Nav";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.summary,
  keywords: ["Software Engineer", ".NET", "ASP.NET Core", "C#", "SQL Server", "Azure", "RAG", "LangGraph", "Jaipur"],
  authors: [{ name: profile.name }],
  openGraph: { type: "website", title, description: profile.summary, siteName: profile.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description: profile.summary },
};

export const viewport: Viewport = { themeColor: "#080d18", colorScheme: "dark" };

const person = {
  "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title,
  worksFor: { "@type": "Organization", name: profile.company },
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">Skip to content</a>
        <Nav name={profile.name} />
        <main id="main">{children}</main>
        <footer className="border-t border-line py-10 text-sm text-muted">
          <div className="container-page flex flex-wrap justify-between gap-2">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <p>{profile.title} · {profile.location}</p>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
