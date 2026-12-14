import { ArrowUpRightIcon } from './Icons.jsx';
import { CASE_STUDIES } from '../content.js';

const PROJECTS = [
  {
    type: 'SEO · Strategy',
    title: 'Organic Growth Systems',
    text: 'A structured approach to turning search intent into measurable visibility: audits, content, technical foundations, and reporting.',
  },
  {
    type: 'Content · Analytics',
    title: 'Search That Converts',
    text: 'Clear content architecture built around the questions people actually ask — and the actions businesses need them to take.',
  },
  {
    type: 'Research · Optimization',
    title: 'The Visibility Audit',
    text: 'A practical lens for finding missed opportunities across competitors, keywords, pages, and performance signals.',
  },
];

function CaseStudy({ client, industry, title, problem, work, results, screenshot }) {
  return (
    <article className="case-study">
      <div>
        <span className="project-type">
          {client} · {industry}
        </span>
        <h3>{title}</h3>
        <dl>
          {problem && (
            <>
              <dt>The problem</dt>
              <dd>{problem}</dd>
            </>
          )}
          <dt>What I did</dt>
          <dd>{work}</dd>
        </dl>
      </div>
      <ul className="case-results">
        {results.map((result) => (
          <li key={result.label}>
            <strong>{result.value}</strong>
            <span>{result.label}</span>
          </li>
        ))}
      </ul>
      {screenshot && (
        <figure>
          <img src={screenshot.src} alt={screenshot.alt} loading="lazy" />
          {screenshot.caption && <figcaption>{screenshot.caption}</figcaption>}
        </figure>
      )}
    </article>
  );
}

export default function Work() {
  return (
    <section className="section-pad work-section" id="work" data-testid="work-section">
      <div className="section-heading">
        <div>
          <div className="section-kicker">03 — Selected work</div>
          <h2>
            Work with<br />
            <i>intent.</i>
          </h2>
        </div>
        <p>
          Real results,<br />and how I get them.
        </p>
      </div>
      <div className="case-list">
        {CASE_STUDIES.map((study) => (
          <CaseStudy key={study.title} {...study} />
        ))}
      </div>
      <div className="section-kicker practice-heading">How I work</div>
      <div className="project-list">
        {PROJECTS.map((project, index) => {
          const number = String(index + 1).padStart(2, '0');
          return (
            <article className="project-card" data-testid={`project-card-${number}`} key={project.title}>
              <span className="project-number">{number}</span>
              <div className="project-main">
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </div>
              <span className="project-arrow">
                <ArrowUpRightIcon size={24} />
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
