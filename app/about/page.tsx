import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Photo from "@/components/Photo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Fifteen years leading brand moments for Nike, Apple, Snap, Block and the City of LA. Now Marisa consults, coming in early to shape the work.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <Nav current="about" />
      <main id="main">
        <div className="dots">
          <header className="wrap page-head">
            <p className="label ink page-kicker">About</p>
            <h1 className="display page-title">Marisa Johnson</h1>
          </header>
        </div>

        <section className="wrap about" aria-label="About Marisa">
          <div className="about-grid">
            {site.portrait ? (
              <Photo
                src={site.portrait}
                alt="Portrait of Marisa Johnson"
                width={1333}
                height={2000}
                sizes="(max-width: 860px) 100vw, 40vw"
                displayHeight="clamp(420px, 48vw, 680px)"
                position="center 25%"
                priority
              />
            ) : (
              <div className="profile-card">
                <p className="display profile-name">
                  marisa
                  <br />
                  johnson
                </p>
                <div className="profile-foot">
                  <p className="label label-light on-dark-muted">Executive Producer</p>
                  <p className="profile-places">{site.locations}</p>
                </div>
              </div>
            )}
            <div className="about-copy">
              <p className="display about-lede">
                Sport, community and culture have shaped my whole life.{" "}
                <span className="muted">For fifteen years, brands have trusted me to connect them to it.</span>
              </p>
              <p className="page-lede">
                I&apos;ve led brand moments for Nike, Apple, Snap, Block and the City of LA. Now I consult, coming
                in early to set the strategy, find the partners and lead the teams through to the moment.
              </p>
              <p className="label label-light about-tags">Sport · Community · Civic · Entertainment · Technology</p>
              <Link className="cta about-cta" href="/lets-talk">
                Let&apos;s talk
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
