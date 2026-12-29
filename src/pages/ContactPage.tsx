import { FormEvent, useState } from 'react';
import { PRODUCT_IMAGES } from '../data/media';
import { validateContactForm } from '../utils/router';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    message?: string;
  }>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm({ name, contact, message });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSent(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div className="page-shell">
      <section className="page-intro">
        <div className="container">
          <h1 className="page-title">Get in touch.</h1>
          <p className="page-sub">
            Reach out for delivery updates, restaurant orders, or wholesale jars.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-visual">
            <div className="contact-img-frame">
              <img
                src={PRODUCT_IMAGES.showcaseFeast}
                alt="Glass jar of Alex Shito beside grilled tilapia, onions, lime, and fried plantain at dusk"
                className="contact-img"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="spec-list contact-details">
              <div className="spec-row">
                <span className="spec-key">Kitchen</span>
                <span className="spec-val">Accra, Ghana</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Phone</span>
                <span className="spec-val tabular">+233 24 555 0140</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Email</span>
                <span className="spec-val">hello@alexshito.com</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">Hours</span>
                <span className="spec-val">Mon to Sat, 8am to 6pm</span>
              </div>
            </div>
          </div>

          <div className="contact-panel">
            {sent ? (
              <div className="contact-sent" id="contact-sent">
                <h2 className="section-title">Message sent.</h2>
                <p className="section-sub">
                  Thank you for writing to Alex Shito. We will reply shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-primary contact-reset"
                  onClick={() => setSent(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                id="contact-form"
                className="checkout-form"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Kwame Boateng"
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span className="field-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-info" className="field-label">
                    Phone or email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    className="field-input"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                    }}
                    placeholder="+233 24 555 0198"
                  />
                  {errors.contact && (
                    <span className="field-error" role="alert">
                      {errors.contact}
                    </span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    className="field-input field-textarea"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell us about your order or question."
                  />
                  {errors.message && (
                    <span className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  id="contact-submit-btn"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
