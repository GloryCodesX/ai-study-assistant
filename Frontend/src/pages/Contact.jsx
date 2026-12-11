
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // Backend submission will be added in a later step.
    alert(
      "The contact form is not connected yet. " +
      "Your message has not been sent."
    );
  }

  return (
    <section className="public-page">
      <div className="page-heading">
        <span className="eyebrow">GET IN TOUCH</span>

        <h1>We would love to hear from you.</h1>

        <p>
          Share feedback, suggest a feature, or tell us
          what would make your study experience better.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>

        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email address</label>

        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
        />

        <label htmlFor="message">Your message</label>

        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="How can we help?"
          rows={5}
          required
        />

        <button type="submit" className="primary-button">
          Send message
        </button>

        <p className="form-note">
          Message delivery will be enabled when the backend
          integration is implemented.
        </p>
      </form>
    </section>
  );
}
