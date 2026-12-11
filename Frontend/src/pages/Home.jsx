
import { Link } from "react-router-dom";
import "./Home.css";
import { BookOpen, Brain, ShieldCheck, MessageCircle, FileText } from "lucide-react";

const services = [
  {
    icon: <FileText className="FileText-icon" />,
    title: "AI PDF Summaries",
    description:
      "Turn lengthy lecture notes into concise summaries that highlight the main ideas.",
  },
  {
    icon: <Brain className="Brain-icon" />,
    title: "Smart Flashcards",
    description:
      "Create question-and-answer cards to practise recalling important concepts.",
  },
  {
    icon: <MessageCircle className ="MessageCircle-icon" />,
    title: "AI Study Assistant",
    description:
      "Ask questions about your learning materials and get help understanding difficult topics.",
  },
  {
    icon:<BookOpen className="BookOpen-icon" />,
    title: "Study Library",
    description:
      "Keep your learning materials and generated study resources organized in one place.",
  },
];

function Home() {
  return (
    <div className="home-page">

      <section className="hero">
        
        <div className="home-image">
        <h1>
          Study smarter<span className ="colored-h1"> with AI.</span>
        </h1>

        <p>
          Upload your study materials and let AI transform them
          into summaries, flashcards and useful study resources.
        </p>
        <p className="hero-note">
            Your learning journey, organized in one place.
          </p>

        <div className="home-buttons">

         <Link to="/register" className="btn1">
           Get Started Free
         </Link>

         <Link to="/login" className="btn2">
           Explore Services
         </Link>

        </div>
        </div>
        <div className="hero-preview">
          <div className="preview-heading">
            <div>
              <span className="preview-label">
                YOUR STUDY SPACE
              </span>
              <h2>Ready to learn?</h2>
            </div>
             <span className="preview-symbol">✦</span>
          </div>
          <div className="preview-item">
            <BookOpen className="BookOpen-icon"/>
            <div>
              <h3>Study materials</h3>
              <p>Keep your learning resources organized.</p>
            </div>
        </div>
        <div className="preview-item">
            <Brain className="Brain-icon"/>
            <div>
              <h3>AI-powered learning</h3>
              <p>Make complex topics easier to review.</p>
            </div>
          </div>
          <div className="preview-item">
            <ShieldCheck className="ShieldCheck-icon"/>
            <div>
              <h3>Active recall</h3>
              <p>Practise what you learn with flashcards.</p>
            </div>
          </div>
          <Link to="/register" className="preview-link">
            Start your study journey →
          </Link>
     </div>
      </section>
       <section className="services-preview">
        <div className="section-heading">
          <span className="eyebrow">WHAT AIVORA OFFERS</span>
          <h2>Everything you need to study smarter</h2>
          <p>
            Tools to help you move from reading your notes
            to understanding and remembering them.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article
              className="service-card"
              key={service.title}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
         <div className="section-action">
          <Link to="/services" className="secondary-button">
            View All Services →
          </Link>
        </div>
      </section>
      <section className="how-it-works">
        <div className="section-heading">
          <span className="eyebrow">A SIMPLE WORKFLOW</span>
          <h2>From lecture notes to revision</h2>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span>01</span>
            <h3>Upload</h3>
            <p>Bring your supported study documents into Aivora.</p>
          </article>
          <article className="step-card">
            <span>02</span>
            <h3>Understand</h3>
            <p>Use available AI tools to explore key ideas.</p>
          </article>
          <article className="step-card">
            <span>03</span>
            <h3>Revise</h3>
            <p>Review summaries and practise with flashcards.</p>
          </article>
        </div>
      </section>
      <section className="final-cta">
        <h2>Make your next study session count.</h2>
        <p>Bring your learning materials together in one place.</p>
        <Link to="/register" className="primary-button">
          Get Started with Aivora
        </Link>
      </section>


      </div>
  );
}

export default Home;