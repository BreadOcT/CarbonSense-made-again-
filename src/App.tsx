/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import UserLogin from './pages/UserLogin';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Onboarding from './pages/Onboarding';
import Settings from './pages/Settings';
import Register from './pages/Register';
import SelectDevice from './pages/SelectDevice';
import UserProfile from './pages/UserProfile';
import BackButton from './components/BackButton';

// Auth Guards (Business Flow)
function UserGuard({ children }: { children: React.ReactNode }) {
  const userEmail = localStorage.getItem('cs_user_email');
  const aiProfile = localStorage.getItem('cs_ai_personality');
  
  if (!userEmail) return <Navigate to="/login" replace />;
  if (!aiProfile) return <Navigate to="/onboarding" replace />;
  
  return <>{children}</>;
}

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const userEmail = localStorage.getItem('cs_user_email');
  if (!userEmail) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const isAdmin = localStorage.getItem('cs_admin_token'); // Mock admin token
  if (!isAdmin) return <Navigate to="/admin" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <BackButton />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<UserLogin />} />
        <Route path="/register" element={<Register />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
        
        {/* Protected User Routes */}
        <Route path="/onboarding" element={<OnboardingGuard><Onboarding /></OnboardingGuard>} />
        <Route path="/select-device" element={<UserGuard><SelectDevice /></UserGuard>} />
        <Route path="/dashboard" element={<UserGuard><Dashboard /></UserGuard>} />
        <Route path="/settings" element={<UserGuard><Settings /></UserGuard>} />
        <Route path="/profile" element={<UserGuard><UserProfile /></UserGuard>} />
      </Routes>
    </BrowserRouter>
  );
}
