import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './MyClasses.css';

export default function MyClasses() {
  const [activeTab, setActiveTab] = useState('Upcoming');

  return (
    <div className="myclasses-container">
      <div className="glow glow-1"></div>
      <Navbar />

      <main className="myclasses-main">
        <div className="myclasses-header">
          <h1>My Classes</h1>
          <p>Manage your learning journey.</p>
        </div>

        {/* Tabs */}
        <div className="myclasses-tabs">
          <button 
            className={activeTab === 'Upcoming' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('Upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={activeTab === 'Joined' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('Joined')}
          >
            Joined
          </button>
          <button 
            className={activeTab === 'Completed' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('Completed')}
          >
            Completed
          </button>
        </div>

        {/* Content Area */}
        <div className="myclasses-content">
          
          {activeTab === 'Upcoming' && (
            <div className="class-list-grid">
              <div className="class-list-card">
                <div className="list-card-image" style={{ background: 'linear-gradient(45deg, #3b82f644, #000)' }}>
                  <span className="live-badge">Starts in 2 hours</span>
                </div>
                <div className="list-card-body">
                  <h3>Python for Beginners</h3>
                  <p>Taught by Prof. Sarah</p>
                  <div className="list-card-footer">
                    <span>📅 Today, 6:00 PM</span>
                    <Link to="/classroom" className="btn-primary small-btn">Join Live</Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Joined' && (
            <div className="class-list-grid">
              <div className="class-list-card">
                <div className="list-card-image" style={{ background: 'linear-gradient(45deg, #ec489944, #000)' }}>
                  <span className="live-badge">Ongoing</span>
                </div>
                <div className="list-card-body">
                  <h3>Graphic Design</h3>
                  <p>Taught by Mike Ross</p>
                  <div className="list-card-footer">
                    <span>📅 Started 10 mins ago</span>
                    <Link to="/classroom" className="btn-primary small-btn" style={{ background: '#10b981' }}>Join Now</Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Completed' && (
            <div className="class-list-grid">
              <div className="class-list-card">
                <div className="list-card-image" style={{ background: 'linear-gradient(45deg, #8b5cf644, #000)' }}>
                  <span className="live-badge">Completed</span>
                </div>
                <div className="list-card-body">
                  <h3>Public Speaking</h3>
                  <p>Taught by Dr. Anjali</p>
                  <div className="list-card-footer">
                    <span>📅 Finished 2 days ago</span>
                    <Link to="/feedback" className="btn-secondary small-btn">Rate Class</Link>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}