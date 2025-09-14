import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm a password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <div className="auth-options">
          <label><input type="checkbox" /> Remember me</label>
          <Link to="#">Forgot password?</Link>
        </div>
        <button type="submit">Login Now</button>
        <p className="auth-switch">
          Don’t have an account? <Link to="/register">Signup now</Link>
        </p>
      </form>
    </div>
  );
}
