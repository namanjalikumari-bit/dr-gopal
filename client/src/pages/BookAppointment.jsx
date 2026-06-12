import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Alert from '../components/Alert.jsx';
import Spinner from '../components/Spinner.jsx';
import Reveal from '../components/Reveal.jsx';
import api, { getErrorMessage } from '../services/api.js';
import { DOCTOR, CALL_LINK, WHATSAPP_LINK, UPI_LINK } from '../data/doctor.js';
import appointmentPhoto from '../assets/dr-gopal-appointment.jpg';

const bookingHighlights = [
  ['🗓️', 'Flexible Scheduling', 'Pick a date and time slot that works for you, morning or evening.'],
  ['⚡', 'Quick Response', 'The clinic confirms your slot on WhatsApp or a phone call.'],
  ['🩺', 'Expert Consultation', 'Careful, practical advice for everyday health problems.'],
  ['📄', 'Report Review Support', 'Upload your reports and get them reviewed with a callback.'],
];

const initial = {
  patientName: '', age: '', gender: '', phone: '', email: '',
  symptoms: '', appointmentType: 'Clinic Visit', preferredDate: '', preferredTime: '',
  paymentOption: 'Book Without Payment', website: '',
};

const TIME_SLOTS = [
  '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM',
];

export default function BookAppointment() {
  usePageMeta(
    'Book Appointment — Dr. Gopal, General Physician Jaipur',
    'Book a clinic visit, phone consultation or report review with Dr. Gopal, MBBS General Physician in Bhankrota, Jaipur. Payment optional at booking.'
  );

  const [form, setForm] = useState(initial);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null); // { appointmentId, message }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const onFile = (e) => {
    const f = e.target.files[0];
    if (f && f.size > 5 * 1024 * 1024) {
      setError('Report file must be 5 MB or smaller.');
      e.target.value = '';
      return;
    }
    setError('');
    setFile(f || null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('report', file);
      const { data } = await api.post('/appointments', fd);
      setSuccess({ message: data.message, appointmentId: data.data.appointmentId });
      setForm(initial);
      setFile(null);
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <>
        <PageHeader eyebrow="Appointment" title="Request submitted ✓" />
        <section className="container-page max-w-2xl py-10">
          <div className="card animate-fade-in-up text-center">
            <p className="text-ink/80">{success.message}</p>
            <p className="mt-4 text-sm text-ink/60">Your appointment ID</p>
            <p className="font-display text-2xl font-semibold tracking-wide text-brand-800">
              {success.appointmentId}
            </p>
            <p className="mt-4 text-sm text-ink/60">
              Please save this ID. You can mention it on call or while uploading reports.
            </p>
            <button className="btn-primary mt-6" onClick={() => setSuccess(null)}>
              Book another appointment
            </button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Book Appointment"
        title="Tell us about the patient"
        intro={`Consultation fee: ₹${DOCTOR.fee} — payment is optional at booking. You can also pay at the clinic.`}
      />
      <section className="container-page grid gap-8 py-10 lg:max-w-5xl lg:grid-cols-3 lg:items-start">
        <aside className="space-y-5 lg:order-2">
          <div className="animate-fade-in overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card">
            <img
              src={appointmentPhoto}
              alt="Dr. Gopal MBBS General Physician Jaipur"
              className="h-40 w-full object-cover"
              loading="lazy"
              width="500"
              height="500"
            />
            <div className="space-y-3 p-5 text-sm">
              <div>
                <p className="font-display text-lg font-semibold text-brand-900">{DOCTOR.name}</p>
                <p className="text-ink/65">{DOCTOR.qualification} · {DOCTOR.specialization}</p>
              </div>
              <div className="rounded-xl bg-brand-50 px-3 py-2 text-brand-800">
                Consultation fee: ₹{DOCTOR.fee} <span className="text-brand-700/70">(optional)</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={CALL_LINK} className="btn-outline !py-2 text-xs transition-transform hover:-translate-y-0.5 active:scale-95">Call {DOCTOR.phone}</a>
                <a href={WHATSAPP_LINK()} target="_blank" rel="noreferrer" className="btn-whatsapp !py-2 text-xs transition-transform hover:-translate-y-0.5 active:scale-95">WhatsApp</a>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-brand-900">
              Quick &amp; Easy Appointment Booking
            </h2>
            <div className="mt-3 space-y-3">
              {bookingHighlights.map(([icon, title, desc], i) => (
                <Reveal
                  key={title}
                  visibleClassName="animate-slide-in-left"
                  delay={i * 90}
                  className="card flex gap-3 !p-4 transition-shadow hover:shadow-xl"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-lg" aria-hidden="true">
                    {icon}
                  </span>
                  <div>
                    <p className="font-semibold text-brand-800">{title}</p>
                    <p className="mt-0.5 text-sm text-ink/65">{desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal
            visibleClassName="animate-slide-in-left"
            delay={bookingHighlights.length * 90}
            className="rounded-2xl border border-saffron/30 bg-saffron/10 p-5"
          >
            <p className="font-semibold text-brand-900">Emergency Contact</p>
            <p className="mt-1 text-sm text-ink/70">
              For urgent issues, please visit the nearest hospital. For everything else, call us
              directly.
            </p>
            <a href={CALL_LINK} className="btn-primary mt-3 w-full transition-transform hover:-translate-y-0.5 active:scale-95 sm:w-auto">
              Call {DOCTOR.phone}
            </a>
          </Reveal>
        </aside>

        <form onSubmit={submit} className="card animate-fade-in-up space-y-5 lg:order-1 lg:col-span-2" noValidate>
          <Alert type="error">{error}</Alert>

          {/* Honeypot — hidden from humans */}
          <input
            type="text" name="website" value={form.website} onChange={set('website')}
            className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="name">Patient name *</label>
              <input id="name" className="field" required maxLength="80" value={form.patientName} onChange={set('patientName')} placeholder="Full name" />
            </div>
            <div>
              <label className="label" htmlFor="age">Age *</label>
              <input id="age" className="field" required type="number" min="0" max="120" value={form.age} onChange={set('age')} placeholder="e.g. 32" />
            </div>
            <div>
              <label className="label" htmlFor="gender">Gender *</label>
              <select id="gender" className="field" required value={form.gender} onChange={set('gender')}>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone number *</label>
              <input id="phone" className="field" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" />
            </div>
            <div>
              <label className="label" htmlFor="email">Email (optional)</label>
              <input id="email" className="field" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="symptoms">Symptoms / problem *</label>
              <textarea id="symptoms" className="field min-h-24" required rows="3" maxLength="1000" value={form.symptoms} onChange={set('symptoms')} placeholder="e.g. Fever since 2 days, body pain…" />
            </div>
            <div>
              <label className="label" htmlFor="type">Appointment type *</label>
              <select id="type" className="field" required value={form.appointmentType} onChange={set('appointmentType')}>
                <option>Clinic Visit</option>
                <option>Phone Call</option>
                <option>Report Review</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="date">Preferred date *</label>
              <input id="date" className="field" required type="date" min={new Date().toISOString().slice(0, 10)} value={form.preferredDate} onChange={set('preferredDate')} />
            </div>
            <div>
              <label className="label" htmlFor="time">Preferred time *</label>
              <select id="time" className="field" required value={form.preferredTime} onChange={set('preferredTime')}>
                <option value="">Select a slot</option>
                {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="report">Report upload (optional)</label>
              <input id="report" className="field !py-2.5 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-brand-700" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={onFile} />
              <p className="mt-1 text-xs text-ink/55">PDF, JPG or PNG · up to 5 MB</p>
            </div>
          </div>

          <fieldset>
            <legend className="label">Payment option</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm ${form.paymentOption === 'Book Without Payment' ? 'border-brand-500 bg-brand-50' : 'border-brand-200'}`}>
                <input type="radio" name="payment" className="mt-0.5 accent-brand-700" checked={form.paymentOption === 'Book Without Payment'} onChange={() => setForm({ ...form, paymentOption: 'Book Without Payment' })} />
                <span>
                  <span className="font-semibold">Book without payment</span>
                  <span className="block text-ink/60">Pay at the clinic or after the call.</span>
                </span>
              </label>
              <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm ${form.paymentOption === 'Pay ₹100 via UPI' ? 'border-brand-500 bg-brand-50' : 'border-brand-200'}`}>
                <input type="radio" name="payment" className="mt-0.5 accent-brand-700" checked={form.paymentOption === 'Pay ₹100 via UPI'} onChange={() => setForm({ ...form, paymentOption: 'Pay ₹100 via UPI' })} />
                <span>
                  <span className="font-semibold">Pay ₹{DOCTOR.fee} by UPI</span>
                  <span className="block text-ink/60">Opens your UPI app. Booking works even if you skip it.</span>
                </span>
              </label>
            </div>
            {form.paymentOption === 'Pay ₹100 via UPI' && (
              <a href={UPI_LINK()} className="btn-outline mt-3 w-full sm:w-auto">
                Open UPI app to pay ₹{DOCTOR.fee}
              </a>
            )}
          </fieldset>

          <button
            type="submit"
            className="btn-primary w-full transition-transform hover:-translate-y-0.5 active:scale-95 disabled:translate-y-0 disabled:opacity-80 disabled:active:scale-100"
            disabled={loading}
          >
            {loading ? <Spinner size="h-5 w-5" light /> : 'Submit appointment request'}
          </button>
          <p className="text-center text-xs text-ink/55">
            By submitting, you agree to our Privacy Policy. Not for emergencies — visit the nearest
            hospital if it is urgent.
          </p>
        </form>
      </section>
    </>
  );
}
