import { useState } from 'react';
import Navbar from '../components/Navbar';
import './Profile.css';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('Joined');

  return (
    <div className="profile-container">
      <Navbar />

      <main className="profile-main">
        <div className="profile-wrapper">
          
          {/* 1. THE COVER BANNER */}
          <div className="cover-banner">
            <div className="banner-overlay"></div>
          </div>

          {/* 2. HEADER (Avatar + Info) */}
          <div className="profile-header">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" 
              alt="Alex Student" 
              className="profile-avatar" 
            />
            <div className="header-info">
              <div className="name-row">
                <h1>Alex Student</h1>
                <span className="verified-badge">✓ Verified Student</span>
              </div>
              <p className="handle">@alex_dev • Computer Science • Parul University</p>
              <p className="bio">Passionate about building web apps and learning new skills. Currently exploring Python and UI/UX Design.</p>
            </div>
            <div className="header-actions">
              <button className="btn-secondary">Share Profile</button>
              <button className="btn-primary">Edit Profile</button>
            </div>
          </div>

          {/* 3. STATS BAR */}
          <div className="stats-bar">
            <div className="stat"><span>5</span> Classes Joined</div>
            <div className="stat"><span>2</span> Classes Created</div>
            <div className="stat"><span>450</span> Star Points</div>
            <div className="stat"><span>4.8 ★</span> Avg. Rating</div>
          </div>

          {/* 4. TABS */}
          <div className="profile-tabs">
            <button 
              className={activeTab === 'Joined' ? 'tab active' : 'tab'}
              onClick={() => setActiveTab('Joined')}
            >
              Joined Classes
            </button>
            <button 
              className={activeTab === 'Created' ? 'tab active' : 'tab'}
              onClick={() => setActiveTab('Created')}
            >
              Created Classes
            </button>
            <button 
              className={activeTab === 'Badges' ? 'tab active' : 'tab'}
              onClick={() => setActiveTab('Badges')}
            >
              Badges
            </button>
          </div>

          {/* 5. BENTO GRID CONTENT (Based on Tab) */}
          <div className="profile-content">
            
            {activeTab === 'Joined' && (
              <div className="bento-grid">
                <div className="bento-card large">
                  <h3>Recent Activity</h3>
                  <div className="activity-list">
                    <div className="activity-item">
                      <div className="class-icon" style={{ background: '#3b82f6' }}>Py</div>
                      <div>
                        <h4>Python for Beginners</h4>
                        <p>Completed • Rated 5.0 ★</p>
                      </div>
                    </div>
                    <div className="activity-item">
                      <div className="class-icon" style={{ background: '#ec4899' }}>GD</div>
                      <div>
                        <h4>Graphic Design</h4>
                        <p>Upcoming • Starts Tomorrow</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bento-card">
                  <h3>Current Streak</h3>
                  <div className="streak-box">
                    <span className="fire-icon">🔥</span>
                    <h2>7 Days</h2>
                    <p>Keep it up!</p>
                  </div>
                </div>

                <div className="bento-card">
                  <h3>Top Skills</h3>
                  <div className="skill-tags">
                    <span>Python</span>
                    <span>React</span>
                    <span>UI Design</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Created' && (
              <div className="bento-grid">
                <div className="bento-card large">
                  <h3>My Created Classes</h3>
                  <p style={{ color: '#a1a1aa', marginTop: '10px' }}>You haven't created any classes yet.</p>
                </div>
              </div>
            )}

            {activeTab === 'Badges' && (
              <div className="bento-grid">
                <div className="bento-card large">
                  <h3>Earned Badges</h3>
                  <div className="badges-grid">
                    <div className="badge-item">🏅 Active Learner</div>
                    <div className="badge-item">⭐ Top Rated</div>
                    <div className="badge-item">🚀 Fast Learner</div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      </main>
    </div>
  );
}