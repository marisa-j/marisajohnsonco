import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "How I work",
  description:
    "Partnership strategy, experiential and creative direction, community and civic work, and advisory. Brands bring Marisa in at the start.",
  alternates: { canonical: "/how-i-work" },
};

const services = [
  { title: "Partnership strategy", body: "Find and build the partnerships that put a brand in the right rooms." },
  {
    title: "Experiential & creative direction",
    body: "Set the vision, then lead the teams and partners who deliver it.",
  },
  { title: "Community & civic", body: "Connect brands to neighborhoods, cities and civic partners, credibly." },
  { title: "Advisory", body: "An ongoing seat at the table while plans take shape." },
];

export default function HowIWork() {
  return (
    <>
      <Nav current="services" />
      <main id="main">
        <div className="dots">
          <header className="wrap page-head">
            <p className="label ink" style={{ margin: "0 0 24px" }}>
              Services
            </p>
            <h1 className="display page-title">How I work</h1>
            <p className="page-lede">
              Brands bring me in at the start. I set the strategy, find the partners and lead the teams through to
              the moment.
            </p>
          </header>
        </div>

        <section className="services" aria-labelledby="engagements">
          <div className="wrap">
            <h2 id="engagements" className="label ink" style={{ margin: "0 0 48px" }}>
              Engagements
            </h2>
            {services.map((s, i) => (
              <div key={s.title} className="service-row">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display service-title" style={{ margin: 0 }}>
                  {s.title}
                </h3>
                <p className="service-body" style={{ margin: 0 }}>
                  {s.body}
                </p>
              </div>
            ))}
            <div className="rule-end dark" />
          </div>
        </section>

        <section className="wrap about" aria-labelledby="about">
          <div className="split" style={{ alignItems: "end" }}>
            {/* TODO: replace with a portrait — add /public/images/portrait.jpg and swap this for <Photo /> */}
            <div className="portrait-placeholder" role="img" aria-label="Portrait of Marisa Johnson (coming soon)" />
            <div>
              <h2 id="about" className="label ink" style={{ margin: "0 0 24px" }}>
                About
              </h2>
              <p className="display about-lede">
                Sport, community and culture have shaped my whole life.{" "}
                <span className="muted">For fifteen years, brands have trusted me to connect them to it.</span>
              </p>
              <p className="label label-light" style={{ margin: "40px 0 0" }}>
                Sport · Community · Civic · Entertainment · Technology
              </p>
            </div>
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
