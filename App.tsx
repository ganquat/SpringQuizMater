import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import StudentDashboard from './pages/StudentDashboard';
import ProctorDashboard from './pages/ProctorDashboard';
import QuestionBank from './pages/QuestionBank';
import QuizResults from './pages/QuizResults';

// A simple navigation component to switch between the demo views
const DemoNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/student', label: 'Student', icon: 'school' },
    { path: '/proctor', label: 'Proctor', icon: 'visibility' },
    { path: '/admin', label: 'Admin', icon: 'admin_panel_settings' },
    { path: '/results', label: 'Results', icon: 'analytics' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex gap-2 bg-secondary/90 backdrop-blur text-white p-2 rounded-full shadow-2xl border border-white/10">
      {navItems.map((item) => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            location.pathname === item.path
              ? 'bg-primary text-secondary'
              : 'hover:bg-white/10 text-gray-300'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
          <span className="hidden md:inline">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/student" replace />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/proctor" element={<ProctorDashboard />} />
          <Route path="/admin" element={<QuestionBank />} />
          <Route path="/results" element={<QuizResults />} />
        </Routes>
        <DemoNav />
    </HashRouter>
  );
};

export default App;