import React from 'react';
import { LogOut } from 'lucide-react';

export default function NavBar({ isLoggedIn, user, onLoginClick, onRegisterClick, onLogout }) {
  return (
    <nav className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 font-bold text-2xl bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            🔗 URLHub
          </div>

          <div className="hidden md:flex gap-8">
            <a href="#myurls" className="text-gray-300 hover:text-white transition-colors font-medium">
              My URLs
            </a>
            {isLoggedIn && user?.role === 'ROLE_ADMIN' && (
              <a href="#admin" className="text-gray-300 hover:text-white transition-colors font-medium">
                Admin Dashboard
              </a>
            )}
          </div>

          <div className="flex gap-3 items-center">
            {isLoggedIn ? (
              <>
                <span className="text-sm text-gray-300">{user?.name}</span>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-200 font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors font-medium"
                >
                  Login
                </button>
                <button
                  onClick={onRegisterClick}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-all duration-200 font-medium"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}