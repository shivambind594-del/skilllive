import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Classroom from './pages/Classroom';
import Explore from './pages/Explore';
import ClassDetails from './pages/ClassDetails';
import CreateClass from './pages/CreateClass';
import Feedback from './pages/Feedback';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import MyClasses from './pages/MyClasses';
import Admin from './pages/Admin'; // <-- Add this

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/classroom" element={<Classroom />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/class/:id" element={<ClassDetails />} />
        <Route path="/create" element={<CreateClass />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/my-classes" element={<MyClasses />} />
        <Route path="/admin" element={<Admin />} /> {/* <-- Add this */}
      </Routes>
    </Router>
  );
}

export default App;