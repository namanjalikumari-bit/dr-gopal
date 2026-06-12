import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';

export default function NotFound() {
  usePageMeta('Page not found — Dr. Gopal Clinic');
  return (
    <section className="container-page py-24 text-center">
      <p className="font-display text-6xl font-semibold text-brand-200">404</p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-brand-900">Page not found</h1>
      <p className="mt-2 text-ink/65">The page you are looking for does not exist.</p>
      <Link to="/" className="btn-primary mt-6">Go to Home</Link>
    </section>
  );
}
