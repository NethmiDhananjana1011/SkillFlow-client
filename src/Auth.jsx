import { useState } from 'react';
import axios from 'axios';

const Auth = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const endpoint = isRegister ? 'register' : 'login';
    
    try {
      const { data } = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, { username, password });
      
      if (!isRegister) {
        // If login successful, save token and notify App
        localStorage.setItem('token', data.token);
        onLogin(); 
      } else {
        // If register successful, switch to login mode
        setIsRegister(false);
        alert('Registration successful! Please log in.');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred');
    }
  };

  return (
    <div className="container" style={{maxWidth: '400px', marginTop: '50px'}}>
      <h2>{isRegister ? 'Register' : 'Login'} to SkillFlow</h2>
      {error && <p style={{color: 'red'}}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <input 
          placeholder="Username" 
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isRegister ? 'Sign Up' : 'Login'}</button>
      </form>

      <p style={{marginTop: '10px'}}>
        {isRegister ? 'Already have an account?' : "Don't have an account?"} 
        <span 
          style={{color: 'blue', cursor: 'pointer', marginLeft: '5px'}} 
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? 'Login' : 'Register'}
        </span>
      </p>
    </div>
  );
};

export default Auth;