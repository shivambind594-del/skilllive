import { Link } from 'react-router-dom'; // <--- 1. Add this import
import './Classroom.css';

export default function Classroom() {
  return (
    <div className="classroom-container">
      <header className="class-header">
        <div className="logo">SkillLive</div>
        
        {/* 2. Change the button to a Link */}
        <Link to="/feedback" className="leave-btn" style={{ textDecoration: 'none' }}>
          Leave Class
        </Link>
        
      </header>

      <main className="class-main">
        <div className="video-wrapper">
          <div className="video-placeholder">
            <p>Jitsi Meet Video Would Embed Here</p>
          </div>
          <div className="participant-count">👥 142 more</div>
        </div>

        <div className="chat-sidebar">
          <h3>Live Chat</h3>
          <div className="chat-messages">
            <div className="message">
              <span className="name">Emmove #H</span>
              <p>How just share my lestructor?</p>
            </div>
            <div className="message">
              <span className="name">Mato Hasey</span>
              <p>Welcome to classy ste!ming!</p>
            </div>
          </div>
          <div className="chat-input-area">
            <input type="text" placeholder="Send a message..." />
            <button className="send-btn">➤</button>
          </div>
        </div>
      </main>
    </div>
  );
}