import Link from "next/link";
import { site } from "@/lib/site";

type Current = "home" | "services" | "talk";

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
        <a className="label hide-sm" href={resumeHref} {...(site.resume ? { download: true } : {})}>
          Résumé ↓
        </a>
        <span className="label label-light nav-status hide-sm">
          <span className="dot" aria-hidden="true" />
          Available for consulting
        </span>
        <Link className="cta" href="/lets-talk" aria-current={current === "talk" ? "page" : undefined}>
          Let&apos;s talk
        </Link>
      </div>
    </nav>
  );
}
