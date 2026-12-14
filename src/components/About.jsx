const STATS = [
  { value: '5+', label: 'Years in SEO & digital' },
  { value: '08', label: 'Core capabilities' },
  { value: '40+', label: 'Keywords ranked top 10' },
];

function About() {
  return (
    <section className="section-pad about-section" id="about" data-testid="about-section">
      <div className="section-kicker">02 — The approach</div>
      <div className="about-grid">
        <h2>
          Useful over<br />
          <i>loud.</i>
        </h2>
        <div>
          <p className="lead-copy">
            Great digital marketing is part research, part empathy, and part relentless refinement.
          </p>
          <p className="body-copy">
            With 5+ years in SEO, I connect what audiences are searching for with what a business
            needs to say next. My work brings structure to complexity — from technical audits and
            AI-powered workflows to content that earns attention.
          </p>
          <a
            className="text-link"
            href="https://www.linkedin.com/in/yashdeepsharma09"
            target="_blank"
            rel="noreferrer"
            data-testid="linkedin-about-link"
          >
            More on LinkedIn <LinkedinIcon size={15} />
          </a>
        </div>
      </div>
      <div className="stat-row">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
