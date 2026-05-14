import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2 } from 'lucide-react';
import api from '../services/api';
import Navbar from '../components/Navbar';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formBody = new URLSearchParams();
      formBody.append('username', formData.email);
      formBody.append('password', formData.password);

      const res = await api.post('/users/login', formBody);
      localStorage.setItem('token', res.data.access_token);
      
      // Fetch user profile
      const userRes = await api.get('/users/me', {
        headers: { Authorization: `Bearer ${res.data.access_token}` }
      });
      localStorage.setItem('user', JSON.stringify(userRes.data));
      
      if (userRes.data.is_admin) {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="glass-card w-full max-w-md p-8 relative overflow-hidden">
          {/* Decorative blur blob */}
          <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-primary/30 rounded-full blur-[50px]"></div>
          
          <h2 className="text-3xl font-bold mb-2 text-white">Welcome back</h2>
          <p className="text-gray-400 mb-8">Enter your credentials to access your account.</p>

          {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg text-sm">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="email"
                  required
                  className="input-field pl-10"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-500" />
                </div>
                <input
                  type="password"
                  required
                  className="input-field pl-10"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex justify-center mt-6">
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Sign In'}
            </button>
          </form>
          <div className="mt-6 text-center text-sm text-gray-400">
            Don't have an account? <Link to="/register" className="text-primary hover:text-primary/80">Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
