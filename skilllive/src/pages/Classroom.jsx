import { useState } from 'react';
import { JitsiMeeting } from '@jitsi/react-sdk';
import './Classroom.css';

export default function Classroom() {
  const roomName = 'SkillLive-Hackathon-Demo-123'; 
  
  const studentProfileName = 'Alex Student';

  const [isInstructor, setIsInstructor] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  const [hasJoined, setHasJoined] = useState(false);

  const SECRET_FACULTY_CODE = 'PARUL2026';

  const handleJoin = (e) => {
    e.preventDefault();
    if (accessCode === SECRET_FACULTY_CODE) {
      setIsInstructor(true);
    } else if (accessCode !== '') {
      setError('Invalid code. Joining as student.');
      setIsInstructor(false);
    }
    setHasJoined(true);
  };

  const handleLeave = () => {
    const confirmLeave = window.confirm("Are you sure you want to exit the live class?");
    if (confirmLeave) {
      window.location.href = '/feedback';
    }
  };

  if (!hasJoined) {
    return (
      <div className="classroom-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div className="join-screen" style={{
          background: 'rgba(255,255,255,0.05)', padding: '40px', borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.1)', width: '400px', textAlign: 'center'
        }}>
          <h1 style={{ marginBottom: '10px' }}>Join Live Class</h1>
          <p style={{ color: '#a1a1aa', marginBottom: '30px' }}>Skill Live Hackathon Demo 123</p>
          
          <form onSubmit={handleJoin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="text" 
              placeholder="Enter Faculty Code (or leave blank)" 
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              style={{
                padding: '15px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '1rem', textAlign: 'center'
              }}
            />
            {error && <p style={{ color: '#ef4444', fontSize: '0.9rem' }}>{error}</p>}
            
            <button type="submit" className="btn-primary" style={{ padding: '15px', fontSize: '1rem' }}>
              Join Meeting
            </button>
          </form>
          
          <p style={{ color: '#71717a', fontSize: '0.8rem', marginTop: '20px' }}>
            Hint: Leave blank to join as a student.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="classroom-container">
      <header className="class-header">
        <div className="logo">SkillLive</div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          
          <div style={{ 
            color: isInstructor ? '#10b981' : '#a1a1aa', 
            fontSize: '0.9rem', 
            fontWeight: 'bold' 
          }}>
            {isInstructor ? '🟢 Instructor (You)' : `⚪ ${studentProfileName}`}
          </div>
          
          <button onClick={handleLeave} className="leave-btn">
            Leave Class
          </button>
        </div>
      </header>

      <main className="class-main">
        <div className="video-wrapper" style={{ padding: 0, overflow: 'hidden' }}>
          <JitsiMeeting
            domain="meet.ffmuc.net"
            roomName={roomName}
            configOverwrite={{
              startWithAudioMuted: !isInstructor, 
              startWithVideoMuted: !isInstructor,
              disableModeratorIndicator: true,
              startScreenSharing: isInstructor,
              enableEmailInStats: false,
              requireDisplayName: false,
              
              // HIDE AUDIO LEVELS TO REMOVE THE MIC ICON
              disableAudioLevels: true,
              hideConferenceSubject: true,

              // Keep the pre-join screen but hide the name input
              prejoinConfig: {
                enabled: true,
                hideDisplayName: true,
              },
              
              toolbarButtons: isInstructor 
                ? ['camera', 'microphone', 'desktop', 'fullscreen'] 
                : [] // Student has ZERO Jitsi buttons
            }}
            interfaceConfigOverwrite={{
              DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
              ENABLE_DISPLAY_NAME_CHANGE: false,
              HIDE_INVITE_MORE_HEADER: true,
              DISABLE_FOCUS_INDICATOR: true,
              SHOW_JITSI_WATERMARK: false,
              DEFAULT_BACKGROUND: '#09090b',
            }}
            userInfo={{
              displayName: isInstructor ? 'Instructor (You)' : studentProfileName, 
            }}
            getIFrameRef={(iframeRef) => {
              iframeRef.style.height = '100%';
              iframeRef.style.width = '100%';
              iframeRef.style.borderRadius = '15px';
            }}
          />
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