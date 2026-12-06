import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Photo from "@/components/Photo";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Let’s talk",
  description: "Tell Marisa what you’re building and where you want it to land.",
  alternates: { canonical: "/lets-talk" },
};

export default function LetsTalk() {
  return (
    <>
      <Nav current="talk" />
      <main id="main">
        <div className="dots">
          <section className="wrap page-head">
            <h1 className="display page-title">Let&apos;s talk.</h1>
            <div className="split" style={{ marginTop: 72 }}>
              <div>
                <p className="page-lede" style={{ marginTop: 0, maxWidth: 460 }}>
                  Tell me what you&apos;re building and where you want it to land.
                </p>
                <a href={`mailto:${site.email}`} className="serif-italic email-link ink" style={{ marginTop: 32 }}>
                  <span className="dot" aria-hidden="true" />
                  {site.email}
                </a>
              </div>
              <ContactForm />
            </div>
          </section>
        </div>
        <section className="photo-row" aria-label="Project photo">
          <div className="wrap photo-grid">
            <Photo
              src="/images/nike-swoosh-panel.jpg"
              alt="Panel conversation on the Nike .SWOOSH stage"
              width={1548}
              height={886}
              sizes="(max-width: 1280px) 100vw, 1216px"
              displayHeight="clamp(300px, 48vw, 680px)"
              caption="Nike · .SWOOSH"
            />
          </div>
        </section>
      </main>
      <Footer compact />
    </>
  );
}
