import { useState } from 'react';
import { EMAIL, EXPERIENCE, LOCATION, ROLE, SOCIALS } from '../data/site.js';

// Messages are delivered by formsubmit.co to the address in data/site.js.
// The first message ever sent triggers a one-time activation email to that address.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [honey, setHoney] = useState(''); // hidden field that only spam bots fill in

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || '(no subject)',
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
          _replyto: form.email,
          _template: 'table',
          _captcha: 'false',
          _honey: honey,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === 'false') {
        throw new Error(data.message || `Form service answered ${res.status}`);
      }
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="contact section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 valign">
            <div className="sec-head info-box full-width md-mb80" data-reveal>
              <div className="phone fz-20 fw-600 underline main-color">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
              <div className="morinfo mt-50 pb-30 bord-thin-bottom">
                <h6 className="mb-15">Based in</h6>
                <p>{LOCATION}</p>
              </div>
              <div className="morinfo mt-30 pb-30 bord-thin-bottom">
                <h6 className="mb-15">Role</h6>
                <p>
                  {ROLE} · {EXPERIENCE}
                </p>
              </div>
              <div className="morinfo mt-30">
                <h6 className="mb-15">Elsewhere</h6>
                <p>
                  {SOCIALS.map((s, i) => (
                    <span key={s.label}>
                      {i > 0 && '\u00a0\u00a0·\u00a0\u00a0'}
                      <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                        {s.label}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-7 offset-lg-1 valign">
            <div className="full-width" data-reveal>
              <div className="sec-head mb-50">
                <h6 className="sub-title main-color mb-15">Let&rsquo;s Chat</h6>
                <h3 className="text-u ls1">
                  Send a <span className="fw-200">message</span>
                </h3>
              </div>

              <form id="contact-form" className="form2" onSubmit={onSubmit}>
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ display: 'none' }}
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                />

                <div className="controls row">
                  <div className="col-lg-6">
                    <div className="form-group mb-30">
                      <input
                        id="form_name"
                        type="text"
                        name="name"
                        placeholder="Name"
                        aria-label="Name"
                        autoComplete="name"
                        value={form.name}
                        onChange={set('name')}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="form-group mb-30">
                      <input
                        id="form_email"
                        type="email"
                        name="email"
                        placeholder="Email"
                        aria-label="Email"
                        autoComplete="email"
                        value={form.email}
                        onChange={set('email')}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group mb-30">
                      <input
                        id="form_subject"
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        aria-label="Subject"
                        value={form.subject}
                        onChange={set('subject')}
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <textarea
                        id="form_message"
                        name="message"
                        placeholder="Message"
                        aria-label="Message"
                        rows="4"
                        value={form.message}
                        onChange={set('message')}
                        required
                      />
                    </div>
                    <div className="mt-30">
                      <button
                        type="submit"
                        className="butn butn-full butn-bord radius-30"
                        disabled={status === 'sending'}
                      >
                        <span className="text">{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                      </button>
                    </div>
                    <p className="fz-14 mt-20" role="status" aria-live="polite" data-form-status={status}>
                      {status === 'sent' && (
                        <span className="main-color">
                          Thanks, your message has been sent. I&rsquo;ll reply by email.
                        </span>
                      )}
                      {status === 'error' && (
                        <span>
                          Sorry, the message could not be sent. Please email me directly at{' '}
                          <a href={`mailto:${EMAIL}`} className="underline main-color">
                            {EMAIL}
                          </a>
                          .
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
