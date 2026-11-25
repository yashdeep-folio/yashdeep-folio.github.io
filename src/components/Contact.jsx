const CONTACT_EMAIL = 'yashdeepsharma045@gmail.com';

function Contact() {
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  // A static site can't send mail itself, so compose it in the visitor's mail app.
  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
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
      <form className="contact-form" data-testid="contact-form" onSubmit={handleSubmit}>
        <label>
          Your name
          <input
            required
            placeholder="Name"
            data-testid="contact-name-input"
            type="text"
            value={form.name}
            onChange={update('name')}
          />
        </label>
        <label>
          Email address
          <input
            required
            placeholder="you@company.com"
            data-testid="contact-email-input"
            type="email"
            value={form.email}
            onChange={update('email')}
          />
        </label>
        <label>
          Message
          <textarea
            required
            placeholder="Tell me a little about what you're working on..."
            data-testid="contact-message-input"
            value={form.message}
            onChange={update('message')}
          />
        </label>
        <button className="button button-accent submit-button" type="submit" data-testid="contact-submit-button">
          Send message <ArrowUpRightIcon size={16} />
        </button>
      </form>
    </section>
  );
}
