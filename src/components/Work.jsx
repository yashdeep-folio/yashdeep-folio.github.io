import { ArrowUpRightIcon } from './Icons.jsx';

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

export default function Work() {
  return (
    <section className="section-pad work-section" id="work" data-testid="work-section">
      <div className="section-heading">
        <div>
          <div className="section-kicker">03 — How I work</div>
          <h2>
            Work with<br />
            <i>intent.</i>
          </h2>
        </div>
        <p>
          The approach behind<br />every project.
        </p>
      </div>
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
