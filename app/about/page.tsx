import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Executive producer and partnerships leader who builds the moments where brands become part of culture, not advertised to it. Nike .SWOOSH, Apple and Beats, Snap, Jordan Brand and Block.",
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
            <div className={`profile-card${site.portrait ? " has-photo" : ""}`}>
              {site.portrait ? (
                <Image
                  src={site.portrait}
                  alt="Portrait of Marisa Johnson"
                  fill
                  priority
                  sizes="(max-width: 860px) 100vw, 40vw"
                  className="profile-photo"
                />
              ) : (
                <p className="display profile-name">
                  marisa
                  <br />
                  johnson
                </p>
              )}
              <div className="profile-foot">
                <p className="label label-light on-dark-muted">Executive Producer</p>
                <p className="profile-places">{site.locations}</p>
              </div>
            </div>
            <div className="about-copy">
              <p className="display about-lede">
                Marisa Johnson is an executive producer and partnerships leader who builds the moments where brands
                become part of culture — <span className="muted">not advertised to it.</span>
              </p>
              <div className="about-body">
                <p>
                  For fifteen years she&apos;s been the person iconic brands trust to hold the center: setting the
                  creative vision, securing the partnerships, and leading the teams who bring it to life. She helped
                  stand up Nike&apos;s .SWOOSH, the brand&apos;s digital innovation platform, translating Web3, gaming,
                  and AI into experiences people could step into. She produced across platforms for Apple and Beats by
                  Dre through the Apple acquisition, led a multimillion-dollar global creator moment at Snap, and
                  produced Jordan Brand&apos;s Super Bowl weekend in the community the brand calls home.
                </p>
                <p>
                  Today she consults through her own practice, La Create Space, advising brands across the Block
                  ecosystem — Square, Cash App, and beyond — on the partnerships, experiences, and community strategy
                  that connect them to culture.
                </p>
                <p>
                  Her work lives at the intersection of four worlds: sport, community, entertainment, and technology.
                  It&apos;s not a strategy she studied — it&apos;s where she&apos;s from, from the court as a kid to the
                  brands that shape the game.
                </p>
              </div>
              <blockquote className="about-quote">
                <p className="serif-italic">
                  “The more digital the world becomes, the more people crave something real. That&apos;s the work I
                  lead.”
                </p>
              </blockquote>
              <p className="label label-light about-tags">Sport · Community · Entertainment · Technology</p>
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
