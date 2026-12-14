import { LinkedinIcon, MailIcon } from './Icons.jsx';
import { CONTACT_EMAIL, LINKEDIN_URL } from '../content.js';

export default function Footer() {
  return (
    <footer className="footer section-pad" data-testid="site-footer">
      <span>© 2026 Yashdeep Sharma</span>
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noreferrer"
        data-testid="footer-linkedin-link"
      >
        <LinkedinIcon size={15} /> LinkedIn
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`} data-testid="footer-email-link">
        <MailIcon size={15} /> Email me
      </a>
      <span className="footer-note">Designed with intent.</span>
    </footer>
  );
}
