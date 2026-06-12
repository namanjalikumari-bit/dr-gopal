import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import Alert from '../components/Alert.jsx';
import Spinner from '../components/Spinner.jsx';
import api, { getErrorMessage } from '../services/api.js';

export default function AdminLogin() {
  usePageMeta('Admin Login — Dr. Gopal Clinic');
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/admin/login', { email, password });
      localStorage.setItem('admin_token', data.data.token);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid min-h-screen place-items-center bg-brand-900 px-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <div className="text-center">
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-brand-700 text-xl font-bold text-white">+</span>
          <h1 className="mt-3 font-display text-xl font-semibold text-brand-900">Admin Login</h1>
          <p className="text-sm text-ink/60">Dr. Gopal Clinic dashboard</p>
        </div>
        <Alert type="error">{error}</Alert>
        <div>
          <label className="label" htmlFor="a-email">Email</label>
          <input id="a-email" className="field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        </div>
        <div>
          <label className="label" htmlFor="a-pass">Password</label>
          <input id="a-pass" className="field" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? <Spinner size="h-5 w-5" light /> : 'Log in'}
        </button>
        <Link to="/" className="block text-center text-sm text-brand-700 hover:underline">← Back to website</Link>
      </form>
    </section>
  );
}
