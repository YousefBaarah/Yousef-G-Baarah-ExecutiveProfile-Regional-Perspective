import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

const NAV = [
  { href: "#alignment", label: "Strategic Relevance" },
  { href: "#proof", label: "Proof" },
  { href: "#work", label: "Selected Work" },
  { href: "#documents", label: "Documents" },
  { href: "#contact", label: "Contact" },
] as const;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yousef G. Baarah",
  jobTitle: "Strategic Communications, Brand & Reputation Executive",
  email: "mailto:yousefgbaarah@gmail.com",
  telephone: "+962779333384",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Amman",
    addressCountry: "JO",
  },
  sameAs: [
    "https://www.linkedin.com/in/yousefgbaarah/",
    "https://www.behance.net/YGB",
  ],
  knowsLanguage: ["Arabic", "English", "French"],
};

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
      />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="topbar" aria-label="Primary navigation">
        <div className="container topbar-inner">
          <a
            className="brandmark"
            href="#top"
            aria-label="Yousef G. Baarah executive profile home"
          >
            YGB<span aria-hidden="true">•</span>
          </a>
          <nav className="topnav" aria-label="Primary">
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="mobile-menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            Menu
          </button>
          <div className={`mobile-nav${menuOpen ? " open" : ""}`} id="mobile-nav">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">Executive Profile · Regional Perspective</div>
              <h1 id="hero-title">
                Yousef
                <br />
                G. Baarah
              </h1>
              <div className="hero-title">
                Strategic Communications, Brand & Reputation Executive
              </div>
              <p className="hero-copy">
                I turn business priorities into visibility, credibility, influence, and
                measurable outcomes — bridging strategy, public narrative, media, brand
                and stakeholder value.
              </p>
              <p className="hero-context">
                A regional executive perspective for organisations navigating complex
                stakeholders, reputation, growth and transformation.
              </p>
              <div className="hero-rule">
                <span>15+ years</span>
                <span>Jordan · MENA · GCC</span>
                <span>Arabic · English</span>
              </div>
            </div>
            <aside className="hero-card" aria-label="Yousef G. Baarah portrait">
              <div className="portrait-stage">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/images/yousef-baarah-profile-400.webp 400w, /images/yousef-baarah-profile-800.webp 800w"
                    sizes="(max-width: 620px) 78vw, (max-width: 980px) 420px, 350px"
                  />
                  <img
                    className="portrait-img"
                    src="/images/yousef-baarah-profile-800.jpg"
                    srcSet="/images/yousef-baarah-profile-400.jpg 400w, /images/yousef-baarah-profile-800.jpg 800w"
                    sizes="(max-width: 620px) 78vw, (max-width: 980px) 420px, 350px"
                    width={350}
                    height={438}
                    alt="Yousef G. Baarah — Strategic Communications, Brand & Reputation Executive"
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="hero-card-copy">
                <p>
                  Media-native. Business-driven. Built across institutional, corporate,
                  media and premium-brand environments.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="alignment" aria-labelledby="alignment-title">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="kicker">01 / Strategic Relevance</div>
              </div>
              <div>
                <h2 id="alignment-title">Where communications becomes a strategic asset.</h2>
                <p className="lead">
                  The strongest contribution I make is helping organisations translate
                  business priorities into a coherent narrative, stronger stakeholder
                  alignment and measurable organisational value.
                </p>
              </div>
            </div>
            <div className="cap-grid">
              <article className="cap">
                <h3>Corporate Narrative</h3>
                <p>
                  Aligning organisational priorities, leadership voice and external
                  communication into one coherent story.
                </p>
              </article>
              <article className="cap">
                <h3>Institutional Positioning</h3>
                <p>
                  Strengthening credibility, reputation, executive visibility and
                  stakeholder confidence in complex environments.
                </p>
              </article>
              <article className="cap">
                <h3>Regional Stakeholder Strategy</h3>
                <p>
                  Connecting communications with media, government, partners, customers
                  and broader business ecosystems.
                </p>
              </article>
              <article className="cap">
                <h3>Brand & Digital Transformation</h3>
                <p>
                  Bringing brand, content, digital channels and execution closer to the
                  organisation's strategic priorities.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section navy" id="proof" aria-labelledby="proof-title">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="kicker">02 / Selected Proof</div>
              </div>
              <div>
                <h2 id="proof-title">Evidence before adjectives.</h2>
                <p className="lead">
                  A selection of outcomes from work across media, institutional
                  communications, premium brands and strategic partnerships.
                </p>
              </div>
            </div>
            <div className="metrics">
              <div className="metric">
                <strong>US$1.2M</strong>
                <span>
                  Partnership / programme value mobilised through{" "}
                  <em>The Journal: Jordan's Annual Investment Guide</em>.
                </span>
              </div>
              <div className="metric">
                <strong>50.3%</strong>
                <span>National TV viewership share during Roya Ramadan 2024.</span>
              </div>
              <div className="metric">
                <strong>48.3M</strong>
                <span>Reach generated for Soul Arabia.</span>
              </div>
              <div className="metric">
                <strong>US$300K+</strong>
                <span>Commercial outcomes generated through Soul Arabia over 32 months.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="kicker">03 / Selected Work</div>
              </div>
              <div>
                <h2 id="work-title">Four moments that explain how I work.</h2>
                <p className="lead">
                  The common thread is not a particular channel or title. It is the
                  ability to connect strategic intent, communications and execution to
                  an outcome.
                </p>
              </div>
            </div>
            <div className="work-grid">
              <article className="case">
                <div className="case-meta">Institutional Influence</div>
                <h3>The Journal</h3>
                <p>
                  Designed and developed a high-value investment-focused publishing
                  platform and partnership ecosystem connecting editorial authority with
                  institutional stakeholders.
                </p>
                <div className="case-result">
                  Result: US$1.2M partnership / programme value mobilised.
                </div>
              </article>
              <article className="case">
                <div className="case-meta">National-Scale Communications</div>
                <h3>Roya Media Group</h3>
                <p>
                  Worked across communications, marketing, media relations and campaign
                  coordination in a high-volume national media environment.
                </p>
                <div className="case-result">
                  Result: 50.3% national viewership share; 65% advertising-spend
                  reduction; 35% reach increase.
                </div>
              </article>
              <article className="case">
                <div className="case-meta">Premium Brand & Commercial Growth</div>
                <h3>Soul Arabia</h3>
                <p>
                  Built a premium lifestyle media platform's audience and commercial
                  ecosystem while leading strategic communications, brand standards and
                  partnership development.
                </p>
                <div className="case-result">
                  Result: 48.3M reach; 62.1M impressions; 400K+ followers; US$300K+
                  commercial outcomes.
                </div>
              </article>
              <article className="case">
                <div className="case-meta">Digital & Commercial Transformation</div>
                <h3>Venture Magazine</h3>
                <p>
                  Combined premium-media positioning, editorial strategy, audience
                  development and commercial partnerships across a broad luxury and
                  hospitality ecosystem.
                </p>
                <div className="case-result">
                  Result: 400% website traffic growth across a premium-brand account
                  ecosystem.
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section dark" aria-labelledby="regional-title">
          <div className="container region">
            <div>
              <div className="kicker">04 / Regional Perspective</div>
              <p className="quote" id="regional-title">
                Built across markets. Fluent in the region.
              </p>
              <div className="region-visual" aria-hidden="true">
                <div className="route" />
                <div className="region-label">Jeddah · Amman · GCC</div>
              </div>
            </div>
            <div className="region-copy">
              <p>
                Raised in Jeddah and professionally developed across Jordan and the
                wider MENA/GCC communications environment, I bring a practical
                understanding of the cultural, institutional and relationship dynamics
                that shape business across the region.
              </p>
              <p>
                My career has included media organisations, institutional environments,
                premium brands, strategic partnerships and reputation-sensitive
                corporate relationships — giving me a perspective that connects
                communication quality with business context.
              </p>
              <div className="region-points">
                <div className="point">GCC business-culture familiarity</div>
                <div className="point">Arabic-native / English-fluent</div>
                <div className="point">Cross-sector stakeholder fluency</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container perspectives">
            <div>
              <div className="kicker">05 / Executive Perspective</div>
              <h2 className="think-head">How I think.</h2>
            </div>
            <div className="principles">
              <div className="principle">
                <strong>“I don't do visibility without value.”</strong>
              </div>
              <div className="principle">
                <strong>“I bridge strategy and execution.”</strong>
              </div>
              <div className="principle">
                <strong>“Media-native. Business-driven.”</strong>
              </div>
              <div className="principle">
                <strong>
                  Communications is a business function — not simply a support function.
                </strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="documents" aria-labelledby="documents-title">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="kicker">06 / Documents</div>
              </div>
              <div>
                <h2 id="documents-title">Go deeper when useful.</h2>
                <p className="lead">
                  A concise executive snapshot first, followed by the complete
                  professional record.
                </p>
              </div>
            </div>
            <div className="downloads">
              <a
                className="download"
                href="/assets/Yousef_Baarah_Executive_Profile_OnePage.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>One-Page Executive Profile</strong>
                  <span>Concise executive snapshot and selected impact.</span>
                </div>
                <span className="btn primary">Open PDF</span>
              </a>
              <a
                className="download"
                href="/assets/Yousef_G_Baarah_Executive_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>Full Executive Resume</strong>
                  <span>Detailed professional history, proof, education and credentials.</span>
                </div>
                <span className="btn">Open PDF</span>
              </a>
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container cta-inner">
            <div>
              <div className="kicker">07 / Where Strategy Aligns</div>
              <h2>
                Open to meaningful strategic alignment where communications, reputation,
                stakeholder influence and organisational growth intersect.
              </h2>
            </div>
            <div className="cta-actions">
              <a
                className="btn primary"
                href="mailto:yousefgbaarah@gmail.com?subject=Strategic%20Alignment"
              >
                Email Yousef
              </a>
              <a
                className="btn secondary"
                href="https://www.linkedin.com/in/yousefgbaarah/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div>© 2026 Yousef G. Baarah</div>
          <div>Strategic Communications · Brand · Reputation</div>
        </div>
      </footer>
    </>
  );
}
