import { site } from "@/lib/site";

function Socials() {
  if (!site.linkedin) return null;
  return (
    <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
      LinkedIn
    </a>
  );
}

function Meta({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`label label-light footer-meta${compact ? " compact wrap" : ""}`}>
      <span>{site.availability}</span>
      <span>{site.locations}</span>
      <Socials />
    </div>
  );
}

export default function Footer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <footer className="footer">
        <Meta compact />
      </footer>
    );
  }
  return (
    <footer id="contact" className="footer">
      <div className="wrap footer-inner">
        <p className="display footer-title">Bring me in early.</p>
        <a href={`mailto:${site.email}`} className="serif-italic email-link">
          <span className="dot" aria-hidden="true" />
          {site.email}
        </a>
        <Meta />
      </div>
    </footer>
  );
}
