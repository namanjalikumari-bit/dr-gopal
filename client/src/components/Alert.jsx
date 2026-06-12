export default function Alert({ type = 'success', children }) {
  if (!children) return null;
  const styles =
    type === 'success'
      ? 'border-brand-200 bg-brand-50 text-brand-800'
      : 'border-red-200 bg-red-50 text-red-700';
  return (
    <div role="alert" className={`rounded-xl border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}
