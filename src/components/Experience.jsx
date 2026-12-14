const EXPERIENCE = [
  {
    id: 'planify-capital-limited',
    date: 'Jun 2026 — now',
    company: 'Planify Capital Limited',
    role: 'Senior Digital Marketer',
    text: 'Secured top-10 Google rankings for 40+ keywords, earned 40+ quality backlinks, and improved discoverability across AI search and answer engines.',
  },
  {
    id: 'bellator-media',
    date: 'Feb 2022 — May 2026',
    company: 'Bellator Media',
    role: 'SEO Executive',
    text: 'Led on-page, off-page, technical SEO, content optimization, link building, reporting, and client collaboration across digital platforms.',
  },
  {
    id: 'phc-khanpur-kalan',
    date: '2021',
    company: 'PHC Khanpur Kalan',
    role: 'Pharmacist Assistant',
    text: 'Maintained precise inventory records and delivered thoughtful, accurate support to patients and customers.',
  },
];

function Experience() {
  return (
    <section className="section-pad experience-section" data-testid="experience-section">
      <div className="section-kicker">04 — The journey</div>
      <div className="experience-heading">
        <h2>
          Built through<br />
          <i>practice.</i>
        </h2>
        <p>
          Every role has sharpened the same belief: the best marketing is clear, considered, and
          accountable.
        </p>
      </div>
      <div className="timeline">
        {EXPERIENCE.map((job) => (
          <div className="timeline-item" data-testid={`experience-${job.id}`} key={job.id}>
            <div className="timeline-date">{job.date}</div>
            <div className="timeline-content">
              <span>{job.company}</span>
              <h3>{job.role}</h3>
              <p>{job.text}</p>
            </div>
            <div className="timeline-mark"></div>
          </div>
        ))}
      </div>
    </section>
  );
}
