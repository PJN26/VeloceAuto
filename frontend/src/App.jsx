import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardPlaceholder from './pages/DashboardPlaceholder';
import AdminDashboard from './pages/AdminDashboard';

function HomeRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated) {
    return user?.role === 'admin' ? (
      <Navigate to="/admin" replace />
    ) : (
      <Navigate to="/dashboard" replace />
    );
  }
  return <Navigate to="/login" replace />;
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Authentication Routes */}
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Customer/Manager/Admin Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPlaceholder />} />
            </Route>

            {/* Role-Protected Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>

            {/* Fallback to Root */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>

        {/* Global notifications toaster configuration */}
        <Toaster
          position="top-right"
          toastOptions={{
            className:
              'bg-slate-900 text-slate-100 border border-slate-800 rounded-xl px-4 py-2.5 text-sm shadow-xl',
            duration: 4000,
            style: {
              background: '#0f172a',
              color: '#f1f5f9',
              borderColor: '#1e293b',
            },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
