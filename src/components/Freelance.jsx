import { ArrowUpRightIcon } from './Icons.jsx';
import { SERVICE_PRICES, TESTIMONIALS } from '../content.js';

const SERVICES = [
  {
    type: 'Audit',
    title: 'SEO & Visibility Audit',
    text: 'A one-time, in-depth review of your site: technical health, on-page gaps, competitors, and keyword opportunities, delivered as a clear, prioritised action plan.',
    points: ['Technical & crawl audit', 'Keyword & competitor gap analysis', 'Prioritised fix list'],
  },
  {
    type: 'Retainer',
    title: 'Monthly SEO Partnership',
    text: 'Ongoing hands-on SEO that compounds: on-page and off-page work, content optimisation, link building, and monthly reporting you can actually read.',
    points: ['On-page & off-page SEO', 'Quality link building', 'Monthly performance report'],
  },
  {
    type: 'AI Search',
    title: 'AEO · GEO Readiness',
    text: 'Make your brand show up in AI answers and answer engines, not just blue links, with structured content, entity signals, and answer-first pages.',
    points: ['AI search visibility review', 'Structured data & entities', 'Answer-first content plan'],
  },
  {
    type: 'Content',
    title: 'Content That Ranks',
    text: 'Search-led content strategy and optimisation built around the questions your customers really ask, and the action you need them to take.',
    points: ['Topic & keyword clusters', 'Briefs for writers', 'Optimising existing pages'],
  },
];

const PROCESS = [
  { title: 'Discovery call', text: 'A free 20-minute chat about your goals, site, and market.' },
  { title: 'Audit & plan', text: 'I review where you stand and share a clear, scoped plan.' },
  { title: 'Execute', text: 'Hands-on work with regular, transparent updates.' },
  { title: 'Report & refine', text: 'Monthly results, insights, and next priorities.' },
];

const pad = (n) => String(n).padStart(2, '0');

export default function Freelance() {
  return (
    <section className="section-pad freelance-section" id="freelance" data-testid="freelance-section">
      <div className="section-heading">
        <div>
          <div className="section-kicker">06 — Freelance</div>
          <h2>
            Hire me<br />
            <i>directly.</i>
          </h2>
        </div>
        <p>
          Open to freelance projects<br />and monthly retainers.
        </p>
      </div>
      <p className="freelance-intro">
        Alongside my full-time role, I take on a small number of freelance clients, so every project
        gets focused, senior attention. Remote-friendly, working with businesses across India and
        abroad.
      </p>

      <div className="freelance-grid">
        {SERVICES.map((service, index) => (
          <article className="freelance-card" key={service.title}>
            <div className="freelance-card-top">
              <span className="project-number">{pad(index + 1)}</span>
              <span className="project-type">{service.type}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <ul>
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {SERVICE_PRICES[service.title] && (
              <p className="freelance-price">From {SERVICE_PRICES[service.title]}</p>
            )}
          </article>
        ))}
      </div>

      <div className="freelance-process">
        <div className="section-kicker">How it works</div>
        <ol>
          {PROCESS.map((step, index) => (
            <li key={step.title}>
              <span>{pad(index + 1)}</span>
              <strong>{step.title}</strong>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {TESTIMONIALS.length > 0 && (
        <div className="testimonials">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name}>
              <blockquote>“{item.quote}”</blockquote>
              <figcaption>
                {item.name}, {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="freelance-cta">
        <p>Pricing is tailored to scope. Tell me about your project and I’ll reply with a proposal.</p>
        <a className="button button-accent" href="#contact" data-testid="freelance-cta-button">
          Start a project <ArrowUpRightIcon size={16} />
        </a>
      </div>
    </section>
  );
}
