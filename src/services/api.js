const API_BASE_URL = 'http://localhost:8080/api';

const apiService = {
  login: (email, password) =>
    fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }).then(r => r.json()),

  register: (name, email, password) =>
    fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    }).then(r => r.json()),

  getURLs: () =>
    fetch(`${API_BASE_URL}/list`).then(r => r.json()),

  createURL: (payload) =>
    fetch(`${API_BASE_URL}/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(r => r.json()),

  deleteURL: (id) =>
    fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' }).then(r => r.json()),

  redirectURL: (shortKey) =>
    fetch(`${API_BASE_URL}/${shortKey}`).then(r => r.json())
};

export default apiService;