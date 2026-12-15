import { CheckIcon } from './Icons.jsx';
import { CASE_STUDIES } from '../content.js';

function CaseStudy({ number, client, industry, period, title, summary, challenge, approach, results, tools, screenshot }) {
  return (
    <article className="case-study" data-testid={`case-study-${number}`}>
      <div className="case-meta">
        <div className="case-number">{number}</div>
        <strong>{client}</strong>
        <span>{industry}</span>
        {period && <span>{period}</span>}
      </div>

      <div>
        <h3>{title}</h3>
        <p className="case-summary">{summary}</p>

        <div className="case-columns">
          {challenge && (
            <div>
              <h4>The challenge</h4>
              <p className="case-summary">{challenge}</p>
            </div>
          )}
          <div>
            <h4>What I did</h4>
            <ol className="case-approach">
              {approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            <h4>Results</h4>
            <ul className="case-results">
              {results.map((result) =>
                result.metric ? (
                  <li key={result.label}>
                    <strong>{result.metric}</strong>
                    {result.label}
                  </li>
                ) : (
                  <li key={result.label} className="case-check">
                    <CheckIcon size={16} />
                    <span>{result.label}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        {screenshot && (
          <figure>
            <img src={screenshot.src} alt={screenshot.alt} loading="lazy" />
            {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
          </figure>
        )}

        {tools?.length > 0 && (
          <ul className="case-tools" aria-label="Tools used">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <section className="section-pad case-section" id="case-studies" data-testid="case-studies-section">
      <div className="section-heading">
        <div>
          <div className="section-kicker">04 — Case studies</div>
          <h2>
            Proof over<br />
            <i>promises.</i>
          </h2>
        </div>
        <p>
          What I did,<br />and what changed.
        </p>
      </div>

      <div className="case-list">
        {CASE_STUDIES.map((study, index) => (
          <CaseStudy key={study.title} number={String(index + 1).padStart(2, '0')} {...study} />
        ))}
      </div>

      <p className="case-note">
        Want more detail on any of these? <a href="#contact">Ask me</a>.
      </p>
    </section>
  );
}
