import Navbar from '../components/Navbar';
import './Admin.css';

const reports = [
  { id: 1, type: 'Inappropriate Chat', user: 'Student #44', class: 'Python 101', time: '10 mins ago' },
  { id: 2, type: 'Spam Class Listing', user: 'Instructor X', class: 'Get Rich Quick', time: '1 hour ago' },
  { id: 3, type: 'Harassment', user: 'Student #12', class: 'Graphic Design', time: '2 hours ago' },
];

const pendingFaculty = [
  { id: 1, name: 'Prof. Sarah Jenkins', dept: 'Computer Science' },
  { id: 2, name: 'Dr. Anjali Desai', dept: 'Data Science' },
];

export default function Admin() {
  return (
    <div className="admin-container">
      <Navbar />

      <main className="admin-main">
        {/* Header */}
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Manage platform safety and faculty verification.</p>
        </div>

        {/* Stats Cards */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <h3>Total Users</h3>
            <h2>1,248</h2>
            <span className="trend up">+12% this week</span>
          </div>
          <div className="admin-stat-card">
            <h3>Active Classes</h3>
            <h2>34</h2>
            <span className="trend up">+5 this week</span>
          </div>
          <div className="admin-stat-card">
            <h3>Pending Reports</h3>
            <h2 style={{ color: '#ef4444' }}>3</h2>
            <span className="trend down">Needs attention</span>
          </div>
          <div className="admin-stat-card">
            <h3>Faculty Pending</h3>
            <h2 style={{ color: '#fbbf24' }}>2</h2>
            <span className="trend">Awaiting review</span>
          </div>
        </div>

        <div className="admin-grid">
          {/* Reports Queue */}
          <div className="admin-card">
            <h2>🚨 Reports Queue</h2>
            <div className="admin-list">
              {reports.map((report) => (
                <div key={report.id} className="admin-list-item">
                  <div className="item-info">
                    <h4>{report.type}</h4>
                    <p>By {report.user} in <strong>{report.class}</strong></p>
                    <span className="time-ago">{report.time}</span>
                  </div>
                  <div className="item-actions">
                    <button className="btn-dismiss">Dismiss</button>
                    <button className="btn-warn">Warn</button>
                    <button className="btn-remove">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Faculty Verification */}
          <div className="admin-card">
            <h2>✅ Faculty Verification</h2>
            <div className="admin-list">
              {pendingFaculty.map((faculty) => (
                <div key={faculty.id} className="admin-list-item">
                  <div className="item-info">
                    <h4>{faculty.name}</h4>
                    <p>{faculty.dept}</p>
                  </div>
                  <div className="item-actions">
                    <button className="btn-approve">Approve</button>
                    <button className="btn-reject">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}