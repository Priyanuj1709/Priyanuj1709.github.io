import { useState } from "react";
import { contact } from "../data/contact.js";
import CopyEmailButton from "../components/CopyEmailButton.jsx";
import "./Contact.css";


export default function Contact() {
  // Where the form is up to: "idle" (ready), "sending", "sent" or "error"
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();     // stop the browser's default page reload
    setStatus("sending");

    const form = event.target;
    const data = new FormData(form);   // collects every field by its "name"

    try {
      const response = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();           // clear the fields
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");       // e.g. no internet connection
    }
  }

  return (
    <>
      <title>Get in touch | Priyanuj Choudhury</title>

      <div className="contact-layout">
        {/* Left: details and direct links */}
        <section className="card contact-info">
          <span className="section-label">Get in touch</span>
          <h1 className="contact-title">Let's talk about what AI could do for you.</h1>
          <p className="contact-intro">
            Hiring for an AI role, or have a problem you think an LLM could solve? Send me a
            message and I'll reply as soon as I can.
          </p>

          <div className="contact-links">
                        <div className="contact-row">
              <span className="contact-row-label">Email</span>
              <a href={`mailto:${contact.email}`} className="contact-row-value contact-email-link">
                {contact.email}
              </a>
              <CopyEmailButton className="btn btn-small" />
            </div>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="contact-row">
              <span className="contact-row-label">LinkedIn</span>
              <span className="contact-row-value">priyanuj-choudhury ↗</span>
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="contact-row">
              <span className="contact-row-label">GitHub</span>
              <span className="contact-row-value">Priyanuj1709 ↗</span>
            </a>
            <a href={contact.cv} download className="contact-row">
              <span className="contact-row-label">CV</span>
              <span className="contact-row-value">Download PDF ↓</span>
            </a>

            <dl className="contact-facts">
              <div><dt>Based in</dt><dd>York, UK</dd></div>
              <div><dt>Right to work</dt><dd>Eligible in the UK until Jan 2028</dd></div>
              <div><dt>Availability</dt><dd>Can start within 2 weeks</dd></div>
            </dl>
          </div>
        </section>

        {/* Right: the form, or a thank-you message once sent */}
        <section className="card contact-form-card">
          {status === "sent" ? (
            <div className="contact-sent" role="status">
              <h2 className="contact-sent-title">Thanks — message sent.</h2>
              <p className="contact-sent-text">I'll get back to you by email as soon as I can.</p>
              <button type="button" className="btn" onClick={() => setStatus("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2 className="contact-form-title">Send a message</h2>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="email">Your email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>
              </div>

              {/* NEW: who's getting in touch */}
              <div className="field">
                <label htmlFor="role">I'm reaching out as</label>
                <select id="role" name="role" defaultValue="" required>
                  <option value="" disabled>Choose one…</option>
                  <option>Recruiter</option>
                  <option>Hiring manager</option>
                  <option>Business with an AI idea</option>
                  <option>Fellow developer</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="topic">What's it about?</label>
                <input id="topic" name="topic" type="text"
                  placeholder="AI role, project idea, collaboration…" />
              </div>

              {/* CHANGED: "field-grow" lets the message box fill the spare space */}
              <div className="field field-grow">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="7" required />
              </div>

              {/* Spam trap: hidden from people, but bots fill it in, so Formspree rejects them */}
              <input type="text" name="_gotcha" className="honeypot" tabIndex="-1" autoComplete="off" />

              {status === "error" && (
                <p className="contact-error" role="alert">
                  Sorry, something went wrong. Please try again, or email me directly at {contact.email}.
                </p>
              )}

              <button type="submit" className="btn btn-primary contact-submit"
                disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </section>
      </div>
    </>
  );
}