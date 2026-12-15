import { CheckIcon } from './Icons.jsx';

const SKILLS = [
  'Technical SEO',
  'AEO · GEO · AIO',
  'AI & Automation',
  'On-page & Off-page SEO',
  'Analytics & Reporting',
  'Keyword Research',
  'SEO Tools & Audits',
  'Client Coordination',
];

export default function Capabilities() {
  return (
    <section className="section-pad capability-section" data-testid="capabilities-section">
      <div className="section-kicker">06 — The toolkit</div>
      <div className="capability-grid">
        <h2>
          Quietly<br />
          <i>obsessed.</i>
        </h2>
        <div className="skill-list">
          {SKILLS.map((skill, index) => (
            <div className="skill" key={skill}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{skill}</strong>
              <CheckIcon size={15} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
