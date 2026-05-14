import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import FaceRegistration from './pages/FaceRegistration';
import FaceScanner from './pages/FaceScanner';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes for Users */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Protected Routes for Admins */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute requireAdmin={true}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/scanner" 
          element={
            <ProtectedRoute requireAdmin={true}>
              <FaceScanner />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/face-setup" 
          element={
            <ProtectedRoute>
              <FaceRegistration />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
