import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import Spinner from '../components/Spinner.jsx';
import Alert from '../components/Alert.jsx';
import StatusBadge from './StatusBadge.jsx';
import api, { getErrorMessage, fileUrl } from '../services/api.js';

const STAT_LABELS = [
  ['totalAppointments', 'Total appointments'],
  ['todayAppointments', "Today's appointments"],
  ['pendingAppointments', 'Pending'],
  ['confirmedAppointments', 'Confirmed'],
  ['completedAppointments', 'Completed'],
  ['cancelledAppointments', 'Cancelled'],
  ['reportReviewRequests', 'Reports to review'],
  ['totalContactQueries', 'Contact queries'],
];

export default function AdminDashboard() {
  usePageMeta('Admin Dashboard — Dr. Gopal Clinic');
  const navigate = useNavigate();

  const [tab, setTab] = useState('appointments');
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [reports, setReports] = useState([]);
  const [queries, setQueries] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', appointmentType: '', preferredDate: '' });
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    const { data } = await api.get('/admin/dashboard');
    setStats(data.data);
  }, []);

  const loadAppointments = useCallback(async (f) => {
    const params = Object.fromEntries(Object.entries(f).filter(([, v]) => v));
    const { data } = await api.get('/appointments', { params });
    setAppointments(data.data.appointments);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      await Promise.all([
        loadStats(),
        loadAppointments(filters),
        api.get('/reports').then(({ data }) => setReports(data.data.reports)),
        api.get('/contact').then(({ data }) => setQueries(data.data.queries)),
      ]);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters, loadStats, loadAppointments]);

  useEffect(() => { loadAll(); /* eslint-disable-next-line */ }, []);

  // Re-query appointments when filters change (debounced for search)
  useEffect(() => {
    const t = setTimeout(() => {
      loadAppointments(filters).catch((err) => setError(getErrorMessage(err)));
    }, 300);
    return () => clearTimeout(t);
  }, [filters, loadAppointments]);

  const setF = (key) => (e) => setFilters({ ...filters, [key]: e.target.value });

  const changeStatus = async (id, status, override = false) => {
    try {
      await api.patch(`/appointments/${id}/status`, { status, override });
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
      setError('');
      loadStats();
    } catch (err) {
      // 409 = another appointment already Confirmed for the same date+time
      if (err.response?.status === 409) {
        const ok = window.confirm(`${err.response.data.message}\n\nConfirm this one anyway?`);
        if (ok) return changeStatus(id, status, true);
        return;
      }
      setError(getErrorMessage(err));
    }
  };

  const changeReportStatus = async (id, status) => {
    try {
      await api.patch(`/reports/${id}/status`, { status });
      setReports((prev) => prev.map((r) => (r._id === id ? { ...r, status } : r)));
      loadStats();
    } catch (err) { setError(getErrorMessage(err)); }
  };

  const deleteQuery = async (id) => {
    if (!window.confirm('Delete this query? This cannot be undone.')) return;
    try {
      await api.delete(`/contact/${id}`);
      setQueries((prev) => prev.filter((q) => q._id !== id));
      loadStats();
    } catch (err) { setError(getErrorMessage(err)); }
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login', { replace: true });
  };

  const fmt = (iso) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

  return (
    <div className="min-h-screen bg-mist">
      <header className="sticky top-0 z-30 border-b border-brand-100 bg-white">
        <div className="container-page flex h-14 items-center justify-between">
          <p className="font-display font-semibold text-brand-900">Dr. Gopal · Admin</p>
          <div className="flex items-center gap-2">
            <button onClick={loadAll} className="btn-outline !px-3 !py-2 text-xs">Refresh</button>
            <button onClick={logout} className="btn-primary !px-3 !py-2 text-xs">Log out</button>
          </div>
        </div>
      </header>

      <main className="container-page space-y-6 py-6">
        <Alert type="error">{error}</Alert>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="Statistics">
          {STAT_LABELS.map(([key, label]) => (
            <div key={key} className="card !p-4">
              <p className="text-2xl font-bold text-brand-800">{stats ? stats[key] : '—'}</p>
              <p className="mt-0.5 text-xs text-ink/60">{label}</p>
            </div>
          ))}
        </section>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto" role="tablist">
          {[
            ['appointments', `Appointments (${appointments.length})`],
            ['reports', `Reports (${reports.length})`],
            ['queries', `Queries (${queries.length})`],
          ].map(([key, label]) => (
            <button
              key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold ${tab === key ? 'bg-brand-700 text-white' : 'bg-white text-ink/70 shadow-card'}`}
            >
              {label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16"><Spinner /></div>
        ) : (
          <>
            {tab === 'appointments' && (
              <section className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <input className="field" placeholder="Search name / phone / ID" value={filters.search} onChange={setF('search')} aria-label="Search appointments" />
                  <select className="field" value={filters.status} onChange={setF('status')} aria-label="Filter by status">
                    <option value="">All statuses</option>
                    {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <select className="field" value={filters.appointmentType} onChange={setF('appointmentType')} aria-label="Filter by type">
                    <option value="">All types</option>
                    {['Clinic Visit', 'Phone Call', 'Report Review'].map((t) => <option key={t}>{t}</option>)}
                  </select>
                  <input className="field" type="date" value={filters.preferredDate} onChange={setF('preferredDate')} aria-label="Filter by date" />
                </div>

                {appointments.length === 0 ? (
                  <p className="card text-center text-sm text-ink/60">No appointments match these filters.</p>
                ) : (
                  <div className="space-y-3">
                    {appointments.map((a) => (
                      <article key={a._id} className="card !p-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-semibold">
                              {a.patientName} <span className="font-normal text-ink/55">· {a.age} yrs · {a.gender}</span>
                            </p>
                            <p className="text-xs text-ink/55">{a.appointmentId} · booked {fmt(a.createdAt)}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge value={a.paymentStatus} />
                            <StatusBadge value={a.status} />
                            <select className="field !w-auto !py-1.5 text-xs" value={a.status} onChange={(e) => changeStatus(a._id, e.target.value)} aria-label={`Change status for ${a.patientName}`}>
                              {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((s) => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink/75">
                          <span><strong>{a.appointmentType}</strong></span>
                          <span>{a.preferredDate} · {a.preferredTime}</span>
                          <a className="font-medium text-brand-700 hover:underline" href={`tel:+91${a.phone}`}>{a.phone}</a>
                          {a.email && <span>{a.email}</span>}
                          {a.reportFile && (
                            <a className="font-medium text-brand-700 hover:underline" href={fileUrl(a.reportFile)} target="_blank" rel="noreferrer">
                              View report ↗
                            </a>
                          )}
                        </div>
                        <button className="mt-2 text-xs font-semibold text-brand-700 hover:underline" onClick={() => setExpanded(expanded === a._id ? null : a._id)}>
                          {expanded === a._id ? 'Hide symptoms' : 'View symptoms'}
                        </button>
                        {expanded === a._id && (
                          <p className="mt-2 rounded-xl bg-mist p-3 text-sm text-ink/80">{a.symptoms}</p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            {tab === 'reports' && (
              <section className="space-y-3">
                {reports.length === 0 ? (
                  <p className="card text-center text-sm text-ink/60">No reports uploaded yet.</p>
                ) : (
                  reports.map((r) => (
                    <article key={r._id} className="card !p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{r.patientName}</p>
                          <p className="text-xs text-ink/55">
                            <a className="hover:underline" href={`tel:+91${r.phone}`}>{r.phone}</a>
                            {r.appointmentId && ` · ${r.appointmentId}`} · {fmt(r.createdAt)}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge value={r.status} />
                          <a className="btn-outline !px-3 !py-1.5 text-xs" href={fileUrl(r.reportFile)} target="_blank" rel="noreferrer">View / Download</a>
                          {r.status === 'Pending Review' ? (
                            <button className="btn-primary !px-3 !py-1.5 text-xs" onClick={() => changeReportStatus(r._id, 'Reviewed')}>Mark reviewed</button>
                          ) : (
                            <button className="btn-outline !px-3 !py-1.5 text-xs" onClick={() => changeReportStatus(r._id, 'Pending Review')}>Mark pending</button>
                          )}
                        </div>
                      </div>
                      {r.note && <p className="mt-2 rounded-xl bg-mist p-3 text-sm text-ink/80">{r.note}</p>}
                    </article>
                  ))
                )}
              </section>
            )}

            {tab === 'queries' && (
              <section className="space-y-3">
                {queries.length === 0 ? (
                  <p className="card text-center text-sm text-ink/60">No contact queries yet.</p>
                ) : (
                  queries.map((q) => (
                    <article key={q._id} className="card !p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold">{q.name}</p>
                          <p className="text-xs text-ink/55">
                            <a className="hover:underline" href={`tel:+91${q.phone}`}>{q.phone}</a> · {fmt(q.createdAt)}
                          </p>
                        </div>
                        <button className="rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100" onClick={() => deleteQuery(q._id)}>
                          Delete
                        </button>
                      </div>
                      <p className="mt-2 rounded-xl bg-mist p-3 text-sm text-ink/80">{q.message}</p>
                    </article>
                  ))
                )}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
