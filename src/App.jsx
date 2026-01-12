import { useState, useEffect } from 'react';
import Dashboard from './Dashboard';
import Auth from './Auth';
import './App.css';

function App() {
  const [token, setToken] = useState(null);

  // Check if user is already logged in (on page refresh)
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) setToken(savedToken);
  }, []);

  const handleLogin = () => {
    setToken(localStorage.getItem('token'));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <div className="App">
      {token ? (
        <>
          <button onClick={handleLogout} style={{float: 'right', background: '#dc3545'}}>Logout</button>
          <Dashboard />
        </>
      ) : (
        <Auth onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;