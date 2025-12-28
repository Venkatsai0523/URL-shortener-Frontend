import React, { useState } from 'react';
import { Link } from 'lucide-react';

export default function URLInputSection({ isLoggedIn, onShorten, loading }) {
  const [urlInput, setUrlInput] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [expiryDays, setExpiryDays] = useState(30);

  const handleShorten = () => {
    if (!urlInput.trim()) {
      alert('Please enter a URL');
      return;
    }
    onShorten({
      originalUrl: urlInput,
      ...(isLoggedIn && { isPrivate, expirationDays: expiryDays })
    });
    setUrlInput('');
    setIsPrivate(false);
    setExpiryDays(30);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <Link className="w-6 h-6 text-indigo-600" />
        <label className="text-2xl font-bold text-gray-800">Shorten Your URL</label>
      </div>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleShorten()}
          placeholder="https://example.com/very/long/url"
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition"
          disabled={loading}
        />
        <button
          onClick={handleShorten}
          disabled={loading}
          className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
        >
          {loading ? '⏳ Processing' : '✨ Shorten'}
        </button>
      </div>

      {isLoggedIn && (
        <div className="border-t pt-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isPrivate"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
                className="w-5 h-5 text-indigo-600 rounded focus:ring-2"
              />
              <label htmlFor="isPrivate" className="text-sm font-medium text-gray-700">
                🔒 Make URL Private
              </label>
            </div>
            <div className="flex items-center gap-3">
              <label htmlFor="expiryDays" className="text-sm font-medium text-gray-700">
                📅 Expires in:
              </label>
              <input
                type="number"
                id="expiryDays"
                min="1"
                max="365"
                value={expiryDays}
                onChange={(e) => setExpiryDays(parseInt(e.target.value) || 1)}
                className="w-20 px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
              />
              <span className="text-sm text-gray-600">days</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}