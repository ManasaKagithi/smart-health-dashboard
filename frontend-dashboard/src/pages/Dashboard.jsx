import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>💧 Welcome to the Water Quality Dashboard</h1>
      <Link to="/login">Go to Login</Link> | <Link to="/register">Go to Register</Link>
    </div>
  );
}
