// ============================================
// FILE: src/App.jsx
// ============================================

import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

// STEP 1: Import all components
import NavBar from './components/NavBar';
import AuthModal from './components/AuthModal';
import URLInputSection from './components/URLInputSection';
import URLTable from './components/URLTable';
import apiService from './services/api';

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function App() {
  // ============================================
  // STEP 2: Define all state variables
  // ============================================
  
  // URL Management
  const [urls, setUrls] = useState([]);
  const [copied, setCopied] = useState(null);
  
  // Loading and Error States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Authentication States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState(null);
  const [authModal, setAuthModal] = useState(null); // 'login' or 'register'
  const [authError, setAuthError] = useState(null);

  // ============================================
  // STEP 3: Fetch URLs on component mount
  // ============================================
  useEffect(() => {
    fetchURLs();
  }, []);

  // ============================================
  // STEP 4: API FUNCTIONS
  // ============================================

  // Function to fetch all URLs from backend
  const fetchURLs = async () => {
    try {
      setLoading(true);
      const data = await apiService.getURLs();
      setUrls(data);
    } catch (err) {
      console.error('Error fetching URLs:', err);
      setError('Failed to load URLs');
    } finally {
      setLoading(false);
    }
  };

  // Function to handle user login
  const handleLogin = async (form) => {
    // Validation
    if (!form.email || !form.password) {
      setAuthError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      // Call login API
      const data = await apiService.login(form.email, form.password);

      if (data.success) {
        // Save user info
        setUser(data);
        setUserId(data.userId);
        setIsLoggedIn(true);
        
        // Close modal and clear errors
        setAuthModal(null);
        setAuthError(null);
        
        // Refresh URLs
        fetchURLs();
      } else {
        setAuthError('Invalid email or password');
      }
    } catch (err) {
      console.error('Login error:', err);
      setAuthError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Function to handle user registration
  const handleRegister = async (form) => {
    // Validation
    if (!form.name || !form.email || !form.password) {
      setAuthError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      // Call register API
      const data = await apiService.register(form.name, form.email, form.password);

      if (data.success || data.id) {
        // Registration successful, show login modal
        setAuthError(null);
        setAuthModal('login');
        alert('Registration successful! Please login with your credentials.');
      } else {
        setAuthError(data.error || 'Registration failed');
      }
    } catch (err) {
      console.error('Register error:', err);
      setAuthError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Function to handle URL shortening
  const handleShorten = async (payload) => {
    // Build the complete payload
    const fullPayload = {
      originalUrl: payload.originalUrl,
      // Only add user info if logged in
      ...(isLoggedIn && {
        userid: userId,
        isPrivate: payload.isPrivate,
        expirationDays: payload.expirationDays
      })
    };

    try {
      setLoading(true);
      // Call create URL API
      const data = await apiService.createURL(fullPayload);
      
      // Add new URL to the top of the list
      setUrls([data, ...urls]);
      setError(null);
    } catch (err) {
      console.error('Error shortening URL:', err);
      setError('Failed to shorten URL. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Function to handle URL deletion
  const handleDelete = async (id) => {
    // Ask for confirmation
    if (!window.confirm('Are you sure you want to delete this URL?')) {
      return;
    }

    try {
      // Call delete API
      await apiService.deleteURL(id);
      
      // Remove URL from list
      setUrls(urls.filter(url => url.id !== id));
      setError(null);
    } catch (err) {
      console.error('Error deleting URL:', err);
      setError('Failed to delete URL. Please try again.');
    }
  };

  // Function to handle short URL click (redirect)
  const handleShortURLClick = async (e, shortKey) => {
    e.preventDefault();

    try {
      // Call redirect API
      const data = await apiService.redirectURL(shortKey);

      // Check if redirect was successful
      if (data.success && data.url) {
        window.open(data.url, '_blank');
      } else {
        setError(data.error || 'URL not found or has expired');
      }
    } catch (err) {
      console.error('Error redirecting:', err);
      setError('Failed to process URL. Please try again.');
    }
  };

  // Function to copy text to clipboard
  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    // Clear "Copied!" message after 2 seconds
    setTimeout(() => setCopied(null), 2000);
  };

  // Function to handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setUserId(null);
    setAuthModal(null);
  };

  // ============================================
  // STEP 5: RENDER COMPONENT
  // ============================================
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      
      {/* Navigation Bar Component */}
      <NavBar
        isLoggedIn={isLoggedIn}
        user={user}
        onLoginClick={() => {
          setAuthModal('login');
          setAuthError(null);
        }}
        onRegisterClick={() => {
          setAuthModal('register');
          setAuthError(null);
        }}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="p-6 md:p-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              URL Shortener
            </h1>
            <p className="text-gray-600">Create short, shareable links instantly</p>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 max-w-2xl mx-auto">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-red-800">{error}</p>
                <button 
                  onClick={() => setError(null)} 
                  className="text-red-600 text-sm hover:underline mt-1"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* URL Input Section Component */}
          <URLInputSection 
            isLoggedIn={isLoggedIn} 
            onShorten={handleShorten} 
            loading={loading} 
          />

          {/* URL Table Component */}
          <URLTable 
            urls={urls} 
            loading={loading} 
            onDelete={handleDelete} 
            onShortURLClick={handleShortURLClick} 
            copied={copied} 
            onCopy={handleCopy} 
          />

        </div>
      </div>

      {/* Auth Modal Component */}
      <AuthModal
        type={authModal}
        isOpen={!!authModal}
        onClose={() => {
          setAuthModal(null);
          setAuthError(null);
        }}
        onSubmit={authModal === 'login' ? handleLogin : handleRegister}
        loading={loading}
        error={authError}
      />

    </div>
  );
}