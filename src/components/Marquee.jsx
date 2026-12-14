const EXPERTISE = ['SEO STRATEGY', 'CONTENT SYSTEMS', 'PERFORMANCE MARKETING', 'SEARCH ANALYTICS'];

function Marquee() {
  return (
    <div className="marquee" aria-label="Areas of expertise" data-testid="expertise-marquee">
      {EXPERTISE.map((item) => (
        <React.Fragment key={item}>
          <span>{item}</span>
          <b>✦</b>
        </React.Fragment>
      ))}
    </div>
  );
}
