export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <div className="border-b border-brand-100 bg-white">
      <div className="container-page py-10 sm:py-14">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-2 font-display text-3xl font-semibold text-brand-900 sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-ink/70">{intro}</p>}
      </div>
    </div>
  );
}
