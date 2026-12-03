import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const navigate = useNavigate();

  // Fake login function
  const handleRoleSwitch = (role) => {
    setShowRoleMenu(false);
    if (role === 'Admin') {
      navigate('/admin');
    } else if (role === 'Faculty') {
      navigate('/create'); // Send faculty to create class
    } else {
      navigate('/'); // Send student to home
    }
  };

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
      </div>
      
      <div className="nav-actions">
        {/* THE DEMO ROLE SWITCHER */}
        <div className="role-switcher-container">
          <button 
            className="role-btn" 
            onClick={() => setShowRoleMenu(!showRoleMenu)}
          >
            Student/Faculty ▼
          </button>
          
          {showRoleMenu && (
            <div className="role-dropdown">
              <div className="dropdown-header">Demo Login: Switch Role</div>
              <button onClick={() => handleRoleSwitch('Student')}>👨‍🎓 Student</button>
              <button onClick={() => handleRoleSwitch('Faculty')}>👨‍🏫 Faculty</button>
              <button onClick={() => handleRoleSwitch('Admin')}>🛡️ Admin</button>
            </div>
          )}
        </div>

        <button className="icon-btn">⬆</button>
        <button className="icon-btn">⬇</button>
      </div>
    </nav>
  );
}