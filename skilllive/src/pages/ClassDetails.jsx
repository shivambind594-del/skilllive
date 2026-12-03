import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './ClassDetails.css';

export default function ClassDetails() {
  return (
    <div className="details-container">
      <div className="glow glow-1"></div>
      <Navbar />

      <main className="details-main">
        <div className="details-content">
          <div className="details-info">
            <span className="level-badge">Beginner</span>
            <h1>HTML & CSS Masterclass</h1>
            <p className="instructor">Taught by <strong>Prof. Sarah Jenkins</strong></p>
            
            <p className="description">
              Learn the fundamentals of web development. In this live session, we will build a responsive webpage from scratch using HTML5 and modern CSS. Perfect for absolute beginners!
            </p>

            <div className="info-grid">
              <div className="info-item">
                <span>📅 Date</span>
                <p>Tomorrow, 6:00 PM</p>
              </div>
              <div className="info-item">
                <span>⏳ Duration</span>
                <p>1.5 Hours</p>
              </div>
              <div className="info-item">
                <span>💺 Seats Left</span>
                <p>12 out of 30</p>
              </div>
            </div>
          </div>

          <div className="join-card">
            <h2>Ready to learn?</h2>
            <p>Join the live classroom to interact with the instructor and other students.</p>
            <Link to="/classroom" className="btn-primary join-btn">
              Join Class Now
            </Link>
            <button className="btn-secondary report-btn">
              🚩 Report Class
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}