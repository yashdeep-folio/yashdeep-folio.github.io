import { Fragment } from 'react';

const EXPERTISE = ['SEO STRATEGY', 'CONTENT SYSTEMS', 'PERFORMANCE MARKETING', 'SEARCH ANALYTICS'];

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Areas of expertise" data-testid="expertise-marquee">
      {EXPERTISE.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <b>✦</b>
        </Fragment>
      ))}
    </div>
  );
}
