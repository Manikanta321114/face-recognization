import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, LayoutDashboard, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="border-b border-white/10 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              EventX
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {!token ? (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors">Login</Link>
                <Link to="/register" className="btn-primary py-2 px-4 text-sm">Sign Up</Link>
              </>
            ) : (
              <>
                <Link 
                  to={user?.is_admin ? "/admin/dashboard" : "/dashboard"} 
                  className="flex items-center text-gray-300 hover:text-white transition-colors"
                >
                  {user?.is_admin ? <ShieldAlert className="w-4 h-4 mr-1" /> : <LayoutDashboard className="w-4 h-4 mr-1" />}
                  Dashboard
                </Link>
                <Link to="/face-setup" className="text-gray-300 hover:text-white transition-colors text-sm">Face Setup</Link>
                <div className="flex items-center space-x-2 pl-4 border-l border-white/10">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-300 hidden sm:block">{user?.name}</span>
                  <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 ml-2 transition-colors">
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
