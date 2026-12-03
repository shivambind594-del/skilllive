import { Link } from 'react-router-dom'; // 1. Import Link
import Navbar from '../components/Navbar';
import './Home.css';

const classes = [
  { id: 1, title: 'Python', rating: 4.9, tag: 'LIVE', color: '#3b82f6' },
  { id: 2, title: 'Graphic Design', rating: 4.8, tag: 'LIVE', color: '#ec4899' },
  { id: 3, title: 'Public Speaking', rating: 4.7, tag: 'LIVE', color: '#8b5cf6' },
];

export default function Home() {
  return (
    <div className="home-container">
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>

      <Navbar />

      <main className="hero">
        <h1 className="hero-title">
          Discover Your Next <br />
          <span className="gradient-text">Passion, Learn Live</span>
        </h1>
        <div className="hero-buttons">
          {/* Make the Explore button go to a new page */}
          <Link to="/explore" className="btn-primary">Explore Classes</Link>
          <button className="btn-secondary">Create a Class</button>
        </div>
      </main>

      <section className="classes-section">
        <h2>Live & Upcoming Classes</h2>
        <div className="classes-grid">
          {classes.map((cls) => (
            /* 2. Wrap the card in a Link */
            <Link to="/classroom" key={cls.id} className="class-card">
              <div className="card-image" style={{ background: `linear-gradient(45deg, ${cls.color}44, #000)` }}>
                <span className="live-badge">🔴 LIVE</span>
              </div>
              <div className="card-footer">
                <h3>{cls.title}</h3>
                <span className="rating">⭐ {cls.rating}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}