import React from 'react';
import { Copy, Trash2, CheckCircle } from 'lucide-react';

export default function URLTable({ urls, loading, onDelete, onShortURLClick, copied, onCopy }) {
  const formatDate = (dateString) => {
    if (!dateString) return '∞ Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Short URL</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Original URL</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Created</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Expires</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Clicks</th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {urls.length > 0 ? (
              urls.map((url) => (
                <tr key={url.id} className="border-b hover:bg-indigo-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => onShortURLClick(e, url.shortKey)}
                        className="text-indigo-600 font-mono text-sm hover:underline cursor-pointer"
                      >
                        {url.shortKey}
                      </button>
                      <button
                        onClick={() => onCopy(`http://localhost:8080/s/${url.shortKey}`, url.id)}
                        className="p-1 hover:bg-gray-200 rounded transition"
                      >
                        <Copy className="w-4 h-4 text-gray-600" />
                      </button>
                      {copied === url.id && <CheckCircle className="w-4 h-4 text-green-600" />}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <a href={url.originalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm truncate block max-w-xs">
                      {url.originalUrl}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{formatDate(url.createdAt)}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{formatDate(url.expiresAt)}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-700">{url.clickCount}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => onDelete(url.id)}
                      disabled={loading}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                  {loading ? '⏳ Loading URLs...' : '📭 No URLs yet. Create one to get started!'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}