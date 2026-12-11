import { Link, useNavigate } from 'react-router-dom';
import { Film, LogOut, Ticket, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <Film className="w-6 h-6 text-red-600" />
          <span>CineBook</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link to="/" className="text-zinc-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/movies" className="text-zinc-300 hover:text-white transition-colors">
            Movies
          </Link>

          {isAuthenticated && (
            <Link
              to="/my-bookings"
              className="flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              <Ticket className="w-4 h-4 text-red-500" />
              <span>My Bookings</span>
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/admin"
              className="flex items-center gap-1 text-red-400 hover:text-red-300 font-medium transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:flex items-center gap-1.5 text-zinc-300">
                <User className="w-4 h-4 text-zinc-400" />
                {user?.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-1.5 rounded text-zinc-300 hover:text-white transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white font-medium transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

