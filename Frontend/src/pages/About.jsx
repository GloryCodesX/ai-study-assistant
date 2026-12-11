
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="public-page">
      <div className="page-heading">
        <span className="eyebrow">ABOUT AIVORA</span>

        

        <h1>Helping students make more of every study session.</h1>

        <p>
          Learning should be about understanding ideas,
          not just spending hours trying to organize notes.
        </p>
      </div>

      <div className="about-content">
        <article className="about-card">
          <h2>Our mission</h2>

          <p>
            Aivora aims to make learning more organized and
            accessible by bringing AI-assisted study tools
            into one convenient workspace.
          </p>
        </article>

        <article className="about-card">
          <h2>Our approach</h2>

          <p>
            We want to help students transform their learning
            materials into summaries, practise with flashcards,
            and ask questions when they need clarification.
          </p>
        </article>

        <article className="about-card">
          <h2>Our vision</h2>

          <p>
            To create a study companion that supports better
            learning habits, deeper understanding, and more
            confident revision.
          </p>
        </article>
      </div>

      <div className="callout">
        <h2>Your next study session starts here.</h2>

        <Link to="/register" className="primary-button">
          Explore Aivora
        </Link>
      </div>
    </section>
  );
}
