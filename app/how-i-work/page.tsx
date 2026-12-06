import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "How I work",
  description:
    "Partnership strategy, experiential and creative direction, community and civic work, and consulting. Brands bring Marisa in at the start.",
  alternates: { canonical: "/how-i-work" },
};

const services = [
  { title: "Partnership Strategy", body: "Find and build the partnerships that put a brand in the right rooms." },
  {
    title: "Experiential & Creative Direction",
    body: "Set the vision, then lead the teams and partners who deliver it.",
  },
  { title: "Community & Civic", body: "Connect brands to neighborhoods, cities and civic partners, credibly." },
  {
    title: "Consulting",
    body: "I come in early, before briefs are locked and budgets are set, to get in front of the project and shape where it lands.",
  },
];

export default function HowIWork() {
  return (
    <>
      <Nav current="services" />
      <main id="main">
        <div className="dots">
          <header className="wrap page-head">
            <p className="label ink page-kicker">Services</p>
            <h1 className="display page-title">How I work</h1>
            <p className="page-lede">
              Brands bring me in at the start. I set the strategy, find the partners and lead the teams through to
              the moment.
            </p>
          </header>
        </div>

        <section id="services" className="services" aria-labelledby="services-heading">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-heading" className="label ink">
                Services
              </h2>
              <Link className="label text-link" href="/lets-talk">
                Let&apos;s talk →
              </Link>
            </div>
            <ol className="service-list">
              {services.map((s, i) => (
                <li key={s.title} className="service-row">
                  <span className="label service-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="service-main">
                    <h3 className="display service-title">{s.title}</h3>
                    <p className="service-body">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="rule-end dark" />
          </div>
        </section>

        <section className="photo-row" aria-label="Project photos">
          <div className="wrap photo-grid">
            <Photo
              src="/images/jordan-here-for-a-reason.jpg"
              alt="Jordan Family “Here for a reason” wall featuring Inglewood business owners"
              width={1080}
              height={1620}
              sizes="(max-width: 860px) 100vw, 33vw"
              displayHeight="clamp(380px, 44vw, 620px)"
              caption="Jordan Brand · Super Bowl"
            />
            <Photo
              src="/images/jordan-hilltop-inglewood.jpg"
              alt="Jordan Family sign outside Hilltop Coffee in Inglewood"
              width={1200}
              height={1404}
              sizes="(max-width: 860px) 100vw, 33vw"
              displayHeight="clamp(380px, 44vw, 620px)"
              caption="Jordan Brand · Inglewood"
            />
            <Photo
              src="/images/cashapp-street-lacrosse.jpg"
              alt="Kids playing at a Cash App Street Lacrosse event"
              width={1012}
              height={1800}
              sizes="(max-width: 860px) 100vw, 33vw"
              displayHeight="clamp(380px, 44vw, 620px)"
              position="center 30%"
              caption="Cash App · PLL Street Lacrosse"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
