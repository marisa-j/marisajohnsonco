import Link from "next/link";
import { site } from "@/lib/site";
import MobileMenu from "@/components/MobileMenu";

type Current = "home" | "services" | "about" | "talk";

export default function Nav({ current }: { current: Current }) {
  const resumeHref = site.resume || "/#experience";
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className="display nav-brand">
        marisa johnson
      </Link>
      <div className="nav-links">
        <Link className="label hide-sm" href="/#projects">
          Work
        </Link>
        <Link
          className="label hide-sm"
          href="/how-i-work#services"
          aria-current={current === "services" ? "page" : undefined}
        >
          Services
        </Link>
        <Link className="label hide-sm" href="/#experience">
          Experience
        </Link>
        <Link className="label hide-sm" href="/about" aria-current={current === "about" ? "page" : undefined}>
          About
        </Link>
        <a className="label hide-sm" href={resumeHref} {...(site.resume ? { download: true } : {})}>
          Résumé ↓
        </a>
        <Link className="cta" href="/lets-talk" aria-current={current === "talk" ? "page" : undefined}>
          Let&apos;s talk
        </Link>
        <MobileMenu
          links={[
            { href: "/#projects", label: "Work" },
            { href: "/how-i-work#services", label: "Services", current: current === "services" },
            { href: "/#experience", label: "Experience" },
            { href: "/about", label: "About", current: current === "about" },
            site.resume
              ? { href: site.resume, label: "Résumé (PDF)", download: true }
              : { href: "/#experience", label: "Résumé" },
          ]}
        />
      </div>
    </nav>
  );
}
