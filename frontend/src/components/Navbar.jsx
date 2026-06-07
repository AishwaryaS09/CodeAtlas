import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/dashboard" className="navbar-brand-mobile">◈ CodeAtlas</Link>
      </div>
      <div className="navbar-right">
        <div className="navbar-user">
          <span className="navbar-user-name">{user?.name}</span>
          <span className="navbar-user-role">{user?.role}</span>
        </div>
        <button className="btn btn-outline btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
