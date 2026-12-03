import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="logo-icon">🔗</span> SkillLive
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/create">Create</Link>
        <Link to="/my-classes">My Classes</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/profile">Profile</Link>
        {/* Added Admin Link with a red color to stand out */}
        <Link to="/admin" style={{ color: '#ef4444', fontWeight: 'bold' }}>Admin</Link>
      </div>
      <div className="nav-actions">
        <button className="role-btn">Student/Faculty</button>
        <button className="icon-btn">⬆</button>
        <button className="icon-btn">⬇</button>
      </div>
    </nav>
  );
}