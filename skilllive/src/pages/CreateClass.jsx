import { useState } from 'react';
import Navbar from '../components/Navbar';
import './CreateClass.css';

export default function CreateClass() {
  const [formData, setFormData] = useState({
    title: '',
    skill: '',
    level: 'Beginner',
    description: '',
    date: '',
    duration: '1',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Class "${formData.title}" published successfully!`);
  };

  return (
    <div className="create-container">
      <div className="glow glow-1"></div>
      <Navbar />

      <main className="create-main">
        <div className="create-card">
          <h1>Create a Live Class</h1>
          <p>Share your skills with the community.</p>

          <form onSubmit={handleSubmit} className="create-form">
            <div className="form-group">
              <label>Class Title</label>
              <input type="text" name="title" required placeholder="e.g., Intro to Python" onChange={handleChange} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Skill Category</label>
                <input type="text" name="skill" required placeholder="e.g., Coding" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Level</label>
                <select name="level" onChange={handleChange}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea name="description" rows="4" required placeholder="What will students learn?" onChange={handleChange}></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="date" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Duration (Hours)</label>
                <input type="number" name="duration" min="1" required onChange={handleChange} />
              </div>
            </div>

            <button type="submit" className="btn-primary submit-btn">Publish Class</button>
          </form>
        </div>
      </main>
    </div>
  );
}