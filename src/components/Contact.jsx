import { useState } from 'react';
import { ArrowUpRightIcon } from './Icons.jsx';
import { CONTACT_EMAIL, WEB3FORMS_KEY } from '../content.js';

const ENDPOINT = 'https://api.web3forms.com/submit';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const subject = `Portfolio inquiry from ${data.name.trim()}`;

    if (!WEB3FORMS_KEY) {
      const body = `${data.message.trim()}\n\nFrom: ${data.name.trim()}\nEmail: ${data.email.trim()}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: WEB3FORMS_KEY, subject }),
      });
      const result = await response.json();
      setStatus(response.ok && result.success ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section-pad contact-section" id="contact" data-testid="contact-section">
      <div className="contact-top">
        <div className="section-kicker">07 — Start a conversation</div>
        <h2>
          Have a good<br />
          <i>question?</i>
        </h2>
        <p>
          Whether you’re hiring, building, or simply curious about better search — I’d like to hear
          from you.
        </p>
      </div>
      {status === 'sent' ? (
        <p className="form-status form-success" role="status" data-testid="contact-success">
          <strong>Thanks, your message is on its way.</strong>
          I’ll reply within 24 hours.
        </p>
      ) : (
        <form className="contact-form" data-testid="contact-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input required name="name" autoComplete="name" placeholder="Name" data-testid="contact-name-input" type="text" />
          </label>
          <label>
            Email address
            <input required name="email" autoComplete="email" placeholder="you@company.com" data-testid="contact-email-input" type="email" />
          </label>
          <label>
            Message
            <textarea required name="message" placeholder="Tell me a little about what you're working on..." data-testid="contact-message-input" />
          </label>
          {/* Hidden from people; bots that tick it are rejected by Web3Forms. */}
          <input className="form-trap" type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" />
          <button
            className="button button-accent submit-button"
            type="submit"
            disabled={status === 'sending'}
            data-testid="contact-submit-button"
          >
            {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRightIcon size={16} />
          </button>
          {status === 'error' && (
            <p className="form-status" role="alert">
              That didn’t send. Please try again, or email me at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          )}
        </form>
      )}
    </section>
  );
}
