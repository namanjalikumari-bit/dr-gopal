const STYLES = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-sky-100 text-sky-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-rose-100 text-rose-700',
  'Pending Review': 'bg-amber-100 text-amber-800',
  Reviewed: 'bg-emerald-100 text-emerald-800',
  'not-required': 'bg-slate-100 text-slate-600',
  'optional-paid': 'bg-violet-100 text-violet-700',
  unpaid: 'bg-slate-100 text-slate-600',
};

export default function StatusBadge({ value }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${STYLES[value] || 'bg-slate-100 text-slate-600'}`}>
      {value}
    </span>
  );
}
