import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Alert from '../components/Alert.jsx';
import Spinner from '../components/Spinner.jsx';
import api, { getErrorMessage } from '../services/api.js';

const initial = { name: '', phone: '', appointmentId: '', note: '', website: '' };

export default function ReportUpload() {
  usePageMeta(
    'Upload Report — Dr. Gopal, Report Review Doctor Jaipur',
    'Upload your lab report (PDF/JPG/PNG, up to 5 MB) for review by Dr. Gopal, MBBS General Physician in Bhankrota, Jaipur. The doctor will review and call you back.'
  );

  const [form, setForm] = useState(initial);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
    if (!file) return setError('Please attach a report file (PDF/JPG/PNG, max 5 MB).');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append('report', file);
      const { data } = await api.post('/reports', fd);
      setSuccess(data.message);
      setForm(initial);
      setFile(null);
      e.target.reset();
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Report Review"
        title="Upload your report"
        intro="Share your lab report and the doctor will review it and call you back to explain. PDF, JPG or PNG — up to 5 MB."
      />
      <section className="container-page max-w-xl py-10">
        <form onSubmit={submit} className="card space-y-5" noValidate>
          <Alert type="success">{success}</Alert>
          <Alert type="error">{error}</Alert>

          <input type="text" name="website" value={form.website} onChange={set('website')} className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true" />

          <div>
            <label className="label" htmlFor="r-name">Patient name *</label>
            <input id="r-name" className="field" required maxLength="80" value={form.name} onChange={set('name')} />
          </div>
          <div>
            <label className="label" htmlFor="r-phone">Phone number *</label>
            <input id="r-phone" className="field" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" />
          </div>
          <div>
            <label className="label" htmlFor="r-apt">Appointment ID (if any)</label>
            <input id="r-apt" className="field" maxLength="30" value={form.appointmentId} onChange={set('appointmentId')} placeholder="e.g. APT-20260612-1A2B" />
          </div>
          <div>
            <label className="label" htmlFor="r-note">Note for the doctor (optional)</label>
            <textarea id="r-note" className="field" rows="3" maxLength="500" value={form.note} onChange={set('note')} placeholder="e.g. CBC report, please check haemoglobin" />
          </div>
          <div>
            <label className="label" htmlFor="r-file">Report file *</label>
            <input id="r-file" className="field !py-2.5 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-brand-700" type="file" required accept=".pdf,.jpg,.jpeg,.png" onChange={onFile} />
          </div>

          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? <Spinner size="h-5 w-5" light /> : 'Upload report'}
          </button>
        </form>
      </section>
    </>
  );
}
