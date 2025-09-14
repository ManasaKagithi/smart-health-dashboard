import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2>📝 Registration</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <label className="terms">
          <input type="checkbox" required /> I accept all terms & conditions
        </label>
        <button type="submit">Register Now</button>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login now</Link>
        </p>
      </form>
    </div>
  );
}
