export default function Spinner({ size = 'h-8 w-8', light = false }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block ${size} animate-spin rounded-full border-[3px] ${
        light ? 'border-white/40 border-t-white' : 'border-brand-200 border-t-brand-700'
      }`}
    />
  );
}
