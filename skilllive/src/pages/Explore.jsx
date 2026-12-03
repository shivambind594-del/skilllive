import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Explore.css';

const allClasses = [
  { id: 1, title: 'Python', skill: 'Coding', level: 'Beginner', rating: 4.9, color: '#3b82f6' },
  { id: 2, title: 'Graphic Design', skill: 'Design', level: 'Intermediate', rating: 4.8, color: '#ec4899' },
  { id: 3, title: 'Public Speaking', skill: 'Soft Skills', level: 'Beginner', rating: 4.7, color: '#8b5cf6' },
  { id: 4, title: 'HTML & CSS', skill: 'Coding', level: 'Beginner', rating: 4.6, color: '#f97316' },
  { id: 5, title: 'Video Editing', skill: 'Design', level: 'Advanced', rating: 4.9, color: '#10b981' },
  { id: 6, title: 'Excel Mastery', skill: 'Productivity', level: 'Intermediate', rating: 4.5, color: '#14b8a6' },
];

export default function Explore() {
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');

  const filteredClasses = allClasses.filter((cls) => {
    const matchesSearch = cls.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cls.skill.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'All' || cls.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="explore-container">
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>

      <Navbar />

      <main className="explore-main">
        <div className="explore-header">
          <h1>Explore Classes</h1>
          <p>Find your next skill to master.</p>
        </div>

        <div className="filter-bar">
          <input 
            type="text" 
            placeholder="🔍 Search by title or skill..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <select 
            className="level-select"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {filteredClasses.length === 0 ? (
          <div className="no-results">
            <h2>No classes found 🕵️‍♂️</h2>
            <p>Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="classes-grid">
            {filteredClasses.map((cls) => (
              <Link to={`/class/${cls.id}`} key={cls.id} className="class-card">
                <div className="card-image" style={{ background: `linear-gradient(45deg, ${cls.color}44, #000)` }}>
                  <span className="level-badge">{cls.level}</span>
                </div>
                <div className="card-footer">
                  <div>
                    <h3>{cls.title}</h3>
                    <span className="skill-text">{cls.skill}</span>
                  </div>
                  <span className="rating">⭐ {cls.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}