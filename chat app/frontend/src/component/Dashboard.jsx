//import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen animate-fade-in">
      <nav className="glass-card mx-4 mt-4 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-all duration-300 border border-red-500/30"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto mt-20 px-4">
        <div className="glass-card p-8 animate-slide-up">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl font-bold text-white">
                {user?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Welcome, {user?.username}!
            </h2>
            <p className="text-white/60">You're successfully logged in</p>
          </div>

          <div className="border-t border-white/20 pt-6">
            <h3 className="text-xl font-semibold text-white mb-4">Account Information</h3>
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/60">Username:</span>
                <span className="text-white font-medium">{user?.username}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/60">Email:</span>
                <span className="text-white font-medium">{user?.email}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/60">Account Status:</span>
                <span className="text-green-400 font-medium">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;