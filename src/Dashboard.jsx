import { useState, useEffect } from 'react';
import { fetchSessions, createSession } from './api';
import TopicChart from './TopicChart'; // <--- 1. IMPORT THIS


const Dashboard = () => {
  const [sessions, setSessions] = useState([]);
  const [formData, setFormData] = useState({ topic: '', duration: '', resource: '', notes: '' });

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const { data } = await fetchSessions();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!formData.topic || !formData.duration) return; 
    await createSession(formData);
    setFormData({ topic: '', duration: '', resource: '', notes: '' });
    loadSessions();
  };

  const totalHours = (sessions.reduce((acc, curr) => acc + curr.duration, 0) / 60).toFixed(1);

  return (
    <div className="container">
      <h1>SkillFlow Dashboard</h1>
      
      {/* Top Stats Section */}
      <div className="stats-container" style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        <div className="summary-card">
          <h2>Total Hours</h2>
          <p className="big-number" style={{ fontSize: '3rem', fontWeight: 'bold' }}>{totalHours}</p>
        </div>
        
        {/* <--- 2. ADD CHART COMPONENT HERE */}
        <TopicChart sessions={sessions} /> 
      </div>

      <hr />

      {/* Input Form */}
      <div className="form-section">
        <h3>Log a Session</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input 
            placeholder="Topic (e.g. React)" 
            value={formData.topic}
            onChange={(e) => setFormData({...formData, topic: e.target.value})} 
            required 
          />
          <input 
            type="number" 
            placeholder="Mins" 
            value={formData.duration}
            onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})} 
            required 
          />
          <input 
            placeholder="Resource" 
            value={formData.resource}
            onChange={(e) => setFormData({...formData, resource: e.target.value})} 
          />
          <button type="submit">Add Log</button>
        </form>
      </div>

      {/* History List */}
      <div className="history-list" style={{ marginTop: '20px' }}>
        <h3>Recent Activity</h3>
        <ul>
          {sessions.map((s) => (
            <li key={s._id} style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
              <strong>{s.topic}</strong>: {s.duration} mins <span style={{color:'gray'}}>(via {s.resource})</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;