import { Link } from 'react-router-dom';
import { DOCTOR, CALL_LINK, WHATSAPP_LINK } from '../data/doctor.js';

export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-900 text-brand-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-semibold text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-700 text-lg font-bold text-white" aria-hidden="true">+</span>
            Dr. Gopal
          </p>
          <p className="mt-3 text-sm text-brand-100/80">
            MBBS · General Physician
            <br />
            {DOCTOR.experience} of clinical experience
            <br />
            Associated with {DOCTOR.workplace}
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ['/', 'Home'],
              ['/about', 'About Doctor'],
              ['/book-appointment', 'Book Appointment'],
              ['/report-upload', 'Report Upload'],
              ['/faq', 'FAQ'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white" to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              'Fever Treatment',
              'Cold & Cough',
              'BP & Diabetes Care',
              'Infection Treatment',
              'Report Review',
              'Phone Consultation',
            ].map((s) => (
              <li key={s}>
                <Link className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white" to="/services">{s}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/90">Contact Details</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li>
              <p className="text-brand-100/60">Location</p>
              <p className="mt-0.5 text-brand-100/90">{DOCTOR.address}</p>
            </li>
            <li>
              <p className="text-brand-100/60">Phone</p>
              <a className="mt-0.5 block transition-all duration-200 hover:translate-x-0.5 hover:text-white" href={CALL_LINK}>{DOCTOR.phone}</a>
              <a className="mt-1 inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white" href={WHATSAPP_LINK()} target="_blank" rel="noreferrer">
                WhatsApp {DOCTOR.phone}
              </a>
            </li>
            <li>
              <p className="text-brand-100/60">Email</p>
              <a className="mt-0.5 block break-all transition-all duration-200 hover:translate-x-0.5 hover:text-white" href={`mailto:${DOCTOR.email}`}>{DOCTOR.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <p className="container-page text-xs text-brand-100/70">
          © {new Date().getFullYear()} Dr. Gopal Clinic. In case of emergency, please visit the nearest hospital immediately.
          {' '}
          <Link className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white" to="/privacy-policy">Privacy Policy</Link>
          {' · '}
          <Link className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white" to="/disclaimer">Medical Disclaimer</Link>
          {' · '}
          <Link className="inline-block transition-all duration-200 hover:translate-x-0.5 hover:text-white" to="/admin/login">Admin Login</Link>
        </p>
      </div>
    </footer>
  );
}
