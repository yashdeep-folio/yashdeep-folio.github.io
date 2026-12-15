import { useState } from 'react';
import { DownloadIcon, LogoMark, MenuIcon } from './Icons.jsx';

const NAV_LINKS = [
  { href: '#case-studies', label: 'Case studies', testId: 'nav-case-studies-link' },
  { href: '#about', label: 'About', testId: 'nav-about-link' },
  { href: '#freelance', label: 'Freelance', testId: 'nav-freelance-link' },
  { href: '#contact', label: 'Contact', testId: 'nav-contact-link' },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav-wrap" data-testid="site-navigation">
      <a className="brand" href="#top" aria-label="Yashdeep Sharma, back to top" data-testid="brand-link">
        <LogoMark />
        <em>Yashdeep Sharma</em>
      </a>

      <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} data-testid="navigation-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} data-testid={link.testId} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="nav-resume"
          data-testid="nav-resume-button"
          href="/assets/Yashdeepsharmaresume.pdf"
          download="Yashdeep-Sharma-CV.pdf"
          aria-label="Download Yashdeep Sharma CV"
          onClick={() => setMenuOpen(false)}
        >
          Get CV <DownloadIcon size={14} />
        </a>
      </div>

      <button
        className="menu-button"
        aria-label="Toggle menu"
        data-testid="mobile-menu-button"
        type="button"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <MenuIcon size={24} />
      </button>
    </nav>
  );
}
