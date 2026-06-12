import axios from 'axios';

// Empty in local dev (Vite proxy handles /api). On Vercel, set
// VITE_API_BASE_URL to the Render backend URL, e.g. https://dr-gopal-api.onrender.com
const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

const api = axios.create({ baseURL: `${API_BASE}/api` });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname.startsWith('/admin')) {
      localStorage.removeItem('admin_token');
      if (window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

export const getErrorMessage = (err) =>
  err.response?.data?.message || 'Something went wrong. Please try again.';

// Report files: Cloudinary returns full https URLs; local mode returns
// "/uploads/..." paths that live on the backend, not the frontend origin.
export const fileUrl = (path) => (path?.startsWith('http') ? path : `${API_BASE}${path}`);

export default api;
