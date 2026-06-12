import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Alert from '../components/Alert.jsx';
import Spinner from '../components/Spinner.jsx';
import Reveal from '../components/Reveal.jsx';
import api, { getErrorMessage } from '../services/api.js';
import { DOCTOR, CALL_LINK, WHATSAPP_LINK, MAP_EMBED_URL, MAP_VIEW_LINK, MAP_DIRECTIONS_LINK } from '../data/doctor.js';

export default function Contact() {
  usePageMeta(
    'Contact — Dr. Gopal, General Physician Bhankrota Jaipur',
    'Contact Dr. Gopal, MBBS General Physician at Bhankrota, Jaipur - 302026. Call, WhatsApp or send a message for clinic appointment and online doctor consultation.'
  );

  const [form, setForm] = useState({ name: '', phone: '', message: '', website: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/contact', form);
      setSuccess(data.message);
      setForm({ name: '', phone: '', message: '', website: '' });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Contact" title="Reach Dr. Gopal’s clinic" />
      <section className="container-page grid gap-8 py-10 lg:grid-cols-2">
        <div className="space-y-4">
          <Reveal className="card !p-5 transition-shadow hover:shadow-xl">
            <div className="flex items-center gap-4">
              <div
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-700 font-display text-xl font-semibold text-white"
                aria-hidden="true"
              >
                Dr
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-brand-900">{DOCTOR.name}</p>
                <p className="text-sm text-ink/65">{DOCTOR.qualification} · {DOCTOR.specialization}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={CALL_LINK} className="btn-primary transition-transform hover:-translate-y-0.5 active:scale-95">Call {DOCTOR.phone}</a>
              <a href={WHATSAPP_LINK()} target="_blank" rel="noreferrer" className="btn-whatsapp transition-transform hover:-translate-y-0.5 active:scale-95">WhatsApp {DOCTOR.phone}</a>
              <a href={`mailto:${DOCTOR.email}`} className="btn-outline transition-transform hover:-translate-y-0.5 active:scale-95">Email</a>
            </div>
          </Reveal>
          <Reveal delay={80} className="card !p-5 space-y-3 text-sm transition-shadow hover:shadow-xl">
            <div>
              <p className="text-ink/55">{DOCTOR.name}</p>
              <p className="font-medium">{DOCTOR.qualification}, {DOCTOR.specialization}</p>
            </div>
            <div>
              <p className="text-ink/55">Clinic Location</p>
              <p className="font-medium">{DOCTOR.address}</p>
            </div>
            <div>
              <p className="text-ink/55">Phone</p>
              <a href={CALL_LINK} className="block font-medium text-brand-700 hover:underline">{DOCTOR.phone}</a>
            </div>
            <div>
              <p className="text-ink/55">Email</p>
              <a href={`mailto:${DOCTOR.email}`} className="block font-medium text-brand-700 hover:underline break-all">{DOCTOR.email}</a>
            </div>
          </Reveal>

          {/* Google Map */}
          <Reveal visibleClassName="animate-fade-in" delay={120} className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card">
            <div className="relative">
              <a
                href={MAP_VIEW_LINK}
                target="_blank"
                rel="noreferrer"
                className="absolute left-3 top-3 z-10 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-card transition-colors hover:bg-brand-50"
              >
                Open in Maps
              </a>
              <iframe
                title="Dr. Gopal Clinic location — Bhankrota, Jaipur"
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full border-0 sm:h-[400px]"
                allowFullScreen
              />
            </div>
            <div className="p-4">
              <a href={MAP_DIRECTIONS_LINK} target="_blank" rel="noreferrer" className="btn-primary w-full transition-transform hover:-translate-y-0.5 active:scale-95">
                Get Directions
              </a>
            </div>
          </Reveal>
        </div>

        <form onSubmit={submit} className="card h-fit animate-fade-in-up space-y-4" noValidate>
          <h2 className="font-display text-xl font-semibold text-brand-900">Send a message</h2>
          <Alert type="success">{success}</Alert>
          <Alert type="error">{error}</Alert>

          <input type="text" name="website" value={form.website} onChange={set('website')} className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true" />

          <div>
            <label className="label" htmlFor="c-name">Name *</label>
            <input id="c-name" className="field" required maxLength="80" value={form.name} onChange={set('name')} />
          </div>
          <div>
            <label className="label" htmlFor="c-phone">Phone *</label>
            <input id="c-phone" className="field" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" />
          </div>
          <div>
            <label className="label" htmlFor="c-msg">Message *</label>
            <textarea id="c-msg" className="field" required rows="4" maxLength="1000" value={form.message} onChange={set('message')} />
          </div>
          <button
            type="submit"
            className="btn-primary w-full transition-transform hover:-translate-y-0.5 active:scale-95 disabled:translate-y-0 disabled:opacity-80 disabled:active:scale-100"
            disabled={loading}
          >
            {loading ? <Spinner size="h-5 w-5" light /> : 'Send message'}
          </button>
        </form>
      </section>
    </>
  );
}
