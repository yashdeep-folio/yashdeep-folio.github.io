import { ArrowUpRightIcon, LinkedinIcon, MailIcon } from './Icons.jsx';
import { CONTACT_EMAIL, LINKEDIN_URL } from '../content.js';

export default function Hero() {
  return (
    <section className="hero section-pad" data-testid="hero-section">
      <div className="hero-copy">
        <div className="eyebrow reveal">
          <span className="status-dot"></span> Available for the right opportunity
        </div>
        <div className="profile-role reveal delay-1" data-testid="profile-role">
          Senior Digital Marketing Executive
        </div>
        <h1 className="reveal delay-1">
          Making brands<br />
          <i>findable.</i>
        </h1>
        <p className="hero-intro reveal delay-2">
          I’m Yashdeep — a performance-driven SEO and digital marketing professional turning search
          intent into lasting growth.
        </p>
        <div className="hero-actions reveal delay-3">
          <a className="button button-accent" href="#case-studies" data-testid="hero-work-button">
            See my work <ArrowUpRightIcon size={16} />
          </a>
          <a className="text-link" href="#contact" data-testid="hero-contact-link">
            Let’s talk <span>↗</span>
          </a>
        </div>
        <div className="hero-contact reveal delay-3">
          <a href={`mailto:${CONTACT_EMAIL}`} data-testid="hero-email-link">
            <MailIcon size={17} /> {CONTACT_EMAIL}
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" data-testid="hero-linkedin-link">
            <LinkedinIcon size={17} /> LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-aside reveal delay-2">
        <div className="texture-card">
          <div className="texture-overlay"></div>
          <div className="texture-label">01 / 04</div>
          <div className="texture-caption">
            Search is not a channel.<br />
            <strong>It’s a conversation.</strong>
          </div>
        </div>
        <div className="hero-meta">
          <span>Currently at</span>
          <strong>Planify Capital Limited</strong>
          <span className="meta-line"></span>
          <span>Based in</span>
          <strong>Gohana, Haryana · India</strong>
        </div>
      </div>
    </section>
  );
}
