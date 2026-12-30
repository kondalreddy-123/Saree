import { useEffect, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { HOUSE_NAME } from "../data/house";
import { contactData } from "../data/sections/aboutContact";
import { whatsappGeneralLink } from "../lib/whatsapp";
import AruviSubpageHeader from "../components/cloth/AruviSubpageHeader";
import ShineHeading from "../components/cloth/ShineHeading";
import BottomHouseRibbon from "../components/cloth/BottomHouseRibbon";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Contact — ${HOUSE_NAME}`;
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="aruvi-subpage">
      <AruviSubpageHeader />

      <main className="aruvi-subpage-shell">
        <header className="aruvi-contact-header">
          <p className="aruvi-detail-eyebrow">{contactData.eyebrow}</p>
          <ShineHeading
            lead={contactData.headingLead}
            shine={contactData.headingShine}
            as="h1"
          />
          <p className="aruvi-subpage-intro">{contactData.intro}</p>
        </header>

        <div className="aruvi-contact-grid">
          <div className="aruvi-contact-info">
            <a
              href={whatsappGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="aruvi-wa-btn"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>{contactData.whatsappButtonLabel}</span>
            </a>
            <p className="aruvi-detail-footnote">{contactData.whatsappNote}</p>

            <div className="aruvi-contact-block">
              <h2 className="aruvi-contact-label">{contactData.emailLabel}</h2>
              <a
                href={`mailto:${contactData.emailPlaceholder}`}
                className="aruvi-contact-value"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{contactData.emailPlaceholder}</span>
              </a>
            </div>

            <div className="aruvi-contact-block">
              <h2 className="aruvi-contact-label">{contactData.socialHeading}</h2>
              <ul className="aruvi-social-list">
                {contactData.socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="aruvi-contact-value">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="aruvi-contact-form-wrap">
            <h2 className="aruvi-section-h2">{contactData.formHeading}</h2>

            {submitted && (
              <p className="aruvi-form-confirm" role="status">
                {contactData.submittedNotice}
              </p>
            )}

            <form className="aruvi-contact-form" onSubmit={handleSubmit}>
              <label className="aruvi-field">
                <span>{contactData.nameLabel}</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={contactData.namePlaceholder}
                />
              </label>

              <label className="aruvi-field">
                <span>{contactData.emailInputLabel}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={contactData.emailInputPlaceholder}
                />
              </label>

              <label className="aruvi-field">
                <span>{contactData.messageLabel}</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={contactData.messagePlaceholder}
                />
              </label>

              <button type="submit" className="cloth-pill-btn aruvi-form-submit">
                <span className="cloth-pill-label">{contactData.submitLabel}</span>
              </button>
            </form>
          </div>
        </div>

        <section className="aruvi-support-section" aria-label={contactData.supportHeading}>
          <h2 className="aruvi-section-h2">{contactData.supportHeading}</h2>
          <div className="aruvi-about-pillars">
            {contactData.supportItems.map((item) => (
              <article key={item.id} id={item.id} className="aruvi-pillar-card">
                <h3 className="aruvi-pillar-title">{item.title}</h3>
                <p className="aruvi-pillar-body">{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <BottomHouseRibbon />
    </div>
  );
}
