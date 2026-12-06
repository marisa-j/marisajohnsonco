import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Photo from "@/components/Photo";
import { site } from "@/lib/site";

const clients = [
  "Nike",
  "Jordan Brand",
  "Apple",
  "Beats by Dre",
  "Microsoft",
  "Snapchat",
  "Block",
  "Square",
  "Cash App",
  "TIDAL",
  "Afterpay",
  "City of LA",
  "Wells Fargo",
  "Westfield",
  "WNBA",
];

const stats = [
  { num: "15+", label: "Years leading brand moments" },
  { num: "$1.1M+", label: "Sponsorship secured" },
  { num: "$1.5M+", label: "Largest budget led, Snapchat" },
  { num: "100+", label: "Civic and small business partners" },
];

const block = [
  {
    brand: "Cash App",
    note: "Sports partnerships that bring real neighborhoods into national brand moments.",
    tags: "PLL · Sports · Community",
  },
  {
    brand: "Square",
    note: "Workshops, trade shows, off-sites and experiential events.",
    tags: "FIFA · Trade shows · Off-sites",
  },
  {
    brand: "Block",
    note: "Holiday markets and small business marketplaces across the ecosystem.",
    tags: "Markets · Small business · Creators",
  },
];

const projects = [
  {
    client: "Jordan Brand",
    project: "Super Bowl",
    note: "Five activations across Inglewood: store takeovers, digital billboards and wheatpasting, built with local businesses.",
    year: "2023",
  },
  {
    client: "Snapchat",
    project: "NewFronts",
    note: "A $1.5M+ global creator activation, from LED stage builds to executive presentations.",
    year: "2024",
  },
  {
    client: "Nike",
    project: ".SWOOSH",
    note: "Lead design producer for Nike’s digital innovation platform: product across web and the SNKRS app, and experiential design through Web3 and gaming, including a global roadshow across the U.S., EMEA and APAC.",
    year: "2022–24",
  },
  {
    client: "City of LA",
    project: "Summits & conventions",
    note: "Managed sponsorships and production for civic summits and conventions, alongside Mayor Bass’s office and the LA Sports & Entertainment Commission.",
    year: "Civic",
  },
  {
    client: "Westfield",
    project: "Cultural moments",
    note: "Led creative strategy and production for Juneteenth and Hispanic Heritage Month, from stage and floral design to talent, including Juneteenth storytelling with Taraji P. Henson.",
    year: "Community",
  },
];

const roles = [
  {
    years: "2017–Now",
    org: "La Create Space",
    role: "Founder & Executive Producer",
    note: "Experiential and creative for Block’s brands: Square, Cash App, Afterpay and TIDAL. $1.1M+ in sponsorship secured.",
  },
  {
    years: "2024–2025",
    org: "Snapchat",
    role: "Lead Brand Producer, Events",
    note: "Global creator activations, reporting to the VP of Marketing.",
  },
  {
    years: "2022–2024",
    org: "Nike .SWOOSH",
    role: "Lead Design Producer",
    note: "Roadshows, keynotes and athlete activations for Nike’s next 50 years.",
  },
  {
    years: "2012–2022",
    org: "Apple · Beats by Dre",
    role: "Senior Producer, Creative Development",
    note: "Campaigns with Billie Eilish and LeBron James; first creative digital PM at Beats.",
  },
];

export default function Home() {
  return (
    <>
      <Nav current="home" />
      <main id="main">
        <div className="dots">
          <header id="top" className="wrap hero">
            <h1 className="hero-name">marisa johnson</h1>
            <div className="label label-light hero-meta">
              <span>Executive Producer · Brand Partnerships · Experiential Strategy</span>
              <span>{site.locations}</span>
            </div>
          </header>
        </div>

        <div className="marquee" role="region" aria-label={`Clients: ${clients.join(", ")}`}>
          <div className="marquee-track display" aria-hidden="true">
            {[...clients, ...clients].map((c, i) => (
              <span key={i}>{c}</span>
            ))}
          </div>
        </div>

        <section className="statement">
          <div className="wrap">
            <p className="display">
              Brands bring me in to show up in culture — <span className="muted">not advertise to it.</span>
            </p>
          </div>
        </section>

        <section className="wrap intro">
          <p className="display intro-lede">
            Fifteen years leading brand moments for Nike, Apple, Snap, Block and the City of LA.{" "}
            <span className="muted">Now I come in early, while the work can still be shaped.</span>
          </p>
          <Link className="label text-link" href="/about" style={{ marginTop: 40 }}>
            More about me →
          </Link>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="display stat-num">{s.num}</p>
                <p className="label label-light stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="photo-row" aria-label="Square projects">
          <div className="wrap photo-grid">
            <Photo
              src="/images/square-fifa-posters.jpg"
              alt="Square small business posters in a storefront window"
              width={1800}
              height={1200}
              displayHeight="clamp(300px, 42vw, 620px)"
              caption="Square · FIFA"
            />
            <Photo
              src="/images/square-coffee-shop.jpg"
              alt="Guests at the Square coffee shop booth at a trade show"
              width={1800}
              height={1200}
              displayHeight="clamp(300px, 42vw, 620px)"
              caption="Square · The Coffee Shop"
            />
          </div>
        </section>

        <section id="projects" className="wrap projects">
          <div className="section-head">
            <h2 className="display section-title">Selected projects</h2>
            <p className="label label-light" style={{ margin: 0 }}>
              Sport · Community · Civic · Technology
            </p>
          </div>

          <div className="feature">
            <div className="feature-head">
              <h3 className="display">Block</h3>
              <p className="label label-light on-dark-muted" style={{ margin: 0 }}>
                Ongoing since 2017 · via La Create Space
              </p>
            </div>
            <div className="feature-grid">
              {block.map((b) => (
                <div key={b.brand}>
                  <p className="display feature-brand">{b.brand}</p>
                  <p className="feature-note">{b.note}</p>
                  <p className="label label-light on-dark-muted" style={{ margin: "20px 0 0" }}>
                    {b.tags}
                  </p>
                </div>
              ))}
            </div>
            <p className="label label-light on-dark-muted" style={{ margin: "40px 0 0" }}>
              Also Afterpay and TIDAL
            </p>
          </div>

          <h3 className="label ink" style={{ margin: "0 0 16px" }}>
            More selected work
          </h3>
          {projects.map((p, i) => (
            <div key={p.client} className="xrow project">
              <span className="label label-light">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="display xrow-title">{p.client}</span>
                <span className="label label-light" style={{ display: "block", marginTop: 6 }}>
                  {p.project}
                </span>
              </span>
              <span className="xrow-body">{p.note}</span>
              <span className="label label-light year" style={{ textAlign: "right" }}>
                {p.year}
              </span>
            </div>
          ))}
          <div className="rule-end" />
        </section>

        <section id="experience" className="experience">
          <div className="wrap">
            <div className="section-head">
              <h2 className="display section-title">Experience</h2>
              {site.resume ? (
                <a className="label text-link" href={site.resume} download>
                  Download résumé ↓
                </a>
              ) : null}
            </div>
            {roles.map((r) => (
              <div key={r.org} className="xrow">
                <span className="label label-light">{r.years}</span>
                <span className="display xrow-title">{r.org}</span>
                <span className="label label-light">{r.role}</span>
                <span className="xrow-body">{r.note}</span>
              </div>
            ))}
            <div className="rule-end dark" />
            <p className="label label-light ink" style={{ margin: "48px 0 0", maxWidth: 820, lineHeight: "24px" }}>
              Also with Microsoft · Wells Fargo · WNBA · LA Sports & Entertainment Commission · LA84 Foundation · LA28 ·
              AfroTech
            </p>
          </div>
        </section>

        <div className="full-photo">
          <Photo
            src="/images/westfield-hispanic-heritage.jpg"
            alt="Folklórico dancers and mariachi performing on a Westfield stage for Hispanic Heritage Month"
            width={1800}
            height={1200}
            sizes="100vw"
            displayHeight="clamp(320px, 50vw, 760px)"
          />
          <p className="wrap label label-light ink" style={{ paddingTop: 14, paddingBottom: 14, margin: 0 }}>
            Westfield · Hispanic Heritage Month
          </p>
        </div>

        <section className="quote">
          <div className="wrap">
            <p className="serif-italic">The future is more human, not less.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
