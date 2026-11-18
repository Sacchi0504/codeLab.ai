import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../screens/LandingPage';
import DashboardPage from '../screens/DashboardPage';
import WorkspacePage from '../screens/WorkspacePage';
import LoginPage from '../screens/LoginPage';
import RegisterPage from '../screens/RegisterPage';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Application Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/home" element={<Navigate to="/dashboard" replace />} />

        {/* Collaborative Coding Room — The Core Product */}
        <Route path="/workspace" element={<WorkspacePage />} />
        <Route path="/project" element={<WorkspacePage />} />
        <Route path="/room/:roomId" element={<WorkspacePage />} />

        {/* Authentication */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
