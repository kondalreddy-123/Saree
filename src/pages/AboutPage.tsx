import { useEffect } from "react";
import { Link } from "react-router-dom";
import { HOUSE_NAME } from "../data/house";
import { aboutData } from "../data/sections/aboutContact";
import AruviSubpageHeader from "../components/cloth/AruviSubpageHeader";
import ShineHeading from "../components/cloth/ShineHeading";
import ClothButton from "../components/cloth/ClothButton";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `About — ${HOUSE_NAME}`;
  }, []);

  return (
    <div className="aruvi-subpage">
      <AruviSubpageHeader />

      <main className="aruvi-subpage-shell">
        <section className="aruvi-about-hero">
          <div className="aruvi-about-hero-copy">
            <p className="aruvi-detail-eyebrow">{aboutData.eyebrow}</p>
            <ShineHeading
              lead={aboutData.headingLead}
              shine={aboutData.headingShine}
              as="h1"
            />
            <p className="aruvi-subpage-intro">{aboutData.intro}</p>
            <div className="aruvi-subpage-actions">
              <ClothButton label={aboutData.ctaLabel} href={aboutData.ctaHref} icon="arrow" />
              <Link to={aboutData.contactCtaHref} className="aruvi-subpage-outline-link">
                {aboutData.contactCtaLabel}
              </Link>
            </div>
          </div>

          <div className="aruvi-about-media">
            <img src={aboutData.heroImage} alt={aboutData.heroAlt} className="aruvi-about-img" />
          </div>
        </section>

        <section className="aruvi-about-story">
          <div className="aruvi-about-story-media">
            <img
              src={aboutData.storyImage}
              alt={aboutData.storyAlt}
              loading="lazy"
              className="aruvi-about-img"
            />
          </div>
          <div className="aruvi-about-story-copy">
            <h2 className="aruvi-section-h2">{aboutData.storyHeading}</h2>
            {aboutData.storyParagraphs.map((p) => (
              <p key={p} className="aruvi-subpage-body">
                {p}
              </p>
            ))}
          </div>
        </section>

        <section className="aruvi-about-pillars" aria-label="Mission, Vision and Quality">
          {aboutData.pillars.map((pillar) => (
            <article key={pillar.title} className="aruvi-pillar-card">
              <h3 className="aruvi-pillar-title">{pillar.title}</h3>
              <p className="aruvi-pillar-body">{pillar.body}</p>
            </article>
          ))}
        </section>
      </main>

      <BottomHouseRibbon />
    </div>
  );
}
