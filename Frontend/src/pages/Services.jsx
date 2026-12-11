
import { Link } from "react-router-dom";

const services = [
  {
    icon: "📄",
    title: "AI PDF Summaries",
    description:
      "Turn lengthy lecture notes into concise summaries that highlight the main ideas.",
  },
  {
    icon: "🧠",
    title: "Smart Flashcards",
    description:
      "Create question-and-answer cards to practise recalling important concepts.",
  },
  {
    icon: "💬",
    title: "AI Study Assistant",
    description:
      "Ask questions about your learning materials and get help understanding difficult topics.",
  },
  {
    icon: "📚",
    title: "Study Library",
    description:
      "Keep your learning materials and generated study resources organized in one place.",
  },
];

export default function Services() {
  return (
    <section className="public-page">
      <div className="page-heading">
        <span className="eyebrow">WHAT AIVORA OFFERS</span>

        <h1>Everything you need to study smarter.</h1>

        <p>
          Tools designed to help you understand your notes,
          practise what you learn, and prepare for exams.
        </p>
      </div>

      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-icon">{service.icon}</div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>
          </article>
        ))}
      </div>

      <div className="callout">
        <h2>Ready to improve your study routine?</h2>

        <p>
          Get started and explore your personal study workspace.
        </p>

        <Link to="/register" className="primary-button">
          Get started free
        </Link>
      </div>
    </section>
  );
}
