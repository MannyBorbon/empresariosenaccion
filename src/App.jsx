import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';

// Admin Layout & Pages
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Members from './pages/admin/Members';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminMembers from './pages/admin/AdminMembers';
import AdminEvents from './pages/admin/AdminEvents';
import AdminNews from './pages/admin/AdminNews';
import Analytics from './pages/admin/Analytics';
import Companies from './pages/admin/Companies';
import NetworkGenealogy from './pages/admin/NetworkGenealogy';
import Services from './pages/admin/Services';
import Payments from './pages/admin/Payments';
import Commissions from './pages/admin/Commissions';
import Roles from './pages/admin/Roles';
import Settings from './pages/admin/Settings';
import Resources from './pages/admin/Resources';
import Notifications from './pages/admin/Notifications';
import AdminMessages from './pages/admin/Messages';

// Member Layout & Pages (New System)
import MemberLayout from './components/member/MemberLayout';
import MemberFeed from './pages/member/MemberFeed';
import MemberProfile from './pages/member/MemberProfile';
import MemberNetwork from './pages/member/MemberNetwork';
import MemberReferrals from './pages/member/MemberReferrals';
import MemberToolbox from './pages/member/MemberToolboxNew';
import MemberPoints from './pages/member/MemberPoints';

// Admin Toolbox
import AdminToolbox from './pages/admin/AdminToolbox';

// Legacy Member Pages (keeping for compatibility)
import ProfileDashboard from './pages/profile/ProfileDashboard';
import Toolbox from './pages/profile/Toolbox';
import CanvasDesigner from './pages/profile/CanvasDesigner';
import WebsiteRequest from './pages/profile/WebsiteRequest';
import MarketingRequest from './pages/profile/MarketingRequest';
import NetworkPage from './pages/profile/NetworkPage';
import AchievementsPage from './pages/profile/AchievementsPage';
import MyNetwork from './pages/profile/MyNetwork';
import CRM from './pages/profile/CRM';
import Academy from './pages/profile/Academy';
import BusinessProfile from './pages/profile/BusinessProfile';
import Feed from './pages/profile/Feed';
import Messages from './pages/profile/Messages';

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/miembro'} replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* Admin Routes - New Layout */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="miembros" element={<Members />} />
        <Route path="eventos" element={<AdminEvents />} />
        <Route path="noticias" element={<AdminNews />} />
        <Route path="analiticas" element={<Analytics />} />
        <Route path="empresas" element={<Companies />} />
        <Route path="red" element={<NetworkGenealogy />} />
        <Route path="recursos" element={<Resources />} />
        <Route path="toolbox" element={<AdminToolbox />} />
        <Route path="toolbox/servicios" element={<Services />} />
        <Route path="toolbox/pagos" element={<Payments />} />
        <Route path="comisiones" element={<Commissions />} />
        <Route path="roles" element={<Roles />} />
        <Route path="configuracion" element={<Settings />} />
        <Route path="notificaciones" element={<Notifications />} />
        <Route path="mensajes" element={<AdminMessages />} />
      </Route>

      {/* New Member Routes with Layout */}
      <Route
        path="/miembro"
        element={
          <ProtectedRoute requiredRole="member">
            <MemberLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<MemberFeed />} />
        <Route path="perfil" element={<MemberProfile />} />
        <Route path="perfil/:userId" element={<MemberProfile />} />
        <Route path="red" element={<MemberNetwork />} />
        <Route path="referidos" element={<MemberReferrals />} />
        <Route path="toolbox" element={<MemberToolbox />} />
        <Route path="puntos" element={<MemberPoints />} />
        <Route path="mensajes" element={<Messages />} />
        <Route path="academia" element={<Academy />} />
        <Route path="configuracion" element={<BusinessProfile />} />
      </Route>

      {/* Legacy Member Routes (redirect to new system) */}
      <Route path="/perfil" element={<Navigate to="/miembro" replace />} />
      <Route path="/perfil/*" element={<Navigate to="/miembro" replace />} />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
