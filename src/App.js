import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './auth/Register';
import Login from './auth/Login';
import Profile from './features/profile/Profile';
import ProfileUpdate from './features/profile/ProfileUpdate';
import MerchantDashboard from './features/dashboard/MerchantDashboard';
import AdminDashboard from './features/dashboard/AdminDashboard';
import DashboardLayout from './components/DashboardLayout';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile-update" element={<ProfileUpdate />} />
        <Route element={<DashboardLayout />}>
          <Route path="/merchant-dashboard" element={<MerchantDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
