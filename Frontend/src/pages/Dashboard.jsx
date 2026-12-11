
import { Link } from "react-router-dom";
import "./Dashboard.css";
function Dashboard() {
  return (
    <div className="page">

      <section className="dashboard-header">

        <div>
          <h1>Welcome back 👋</h1>
          <p>
            Continue your learning journey.
          </p>
        </div>

        <Link to="/upload">
          Upload Study Material
        </Link>

      </section>

      <section className="stats">

        <div className="stat-card">
          <h3>Documents</h3>
          <p>0</p>
        </div>

        <div className="stat-card">
          <h3>Summaries</h3>
          <p>0</p>
        </div>

        <div className="stat-card">
          <h3>Flashcards</h3>
          <p>0</p>
        </div>

        <div className="stat-card">
          <h3>Study Sessions</h3>
          <p>0</p>
        </div>

      </section>

      <section className="dashboard-section">

        <h2>Recent Study Materials</h2>

        <p>
          You haven't uploaded any study materials yet.
        </p>

      </section>

    </div>
  );
}

export default Dashboard;

