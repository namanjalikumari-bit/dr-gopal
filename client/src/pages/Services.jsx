import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';

const services = [
  ['Fever Treatment', 'Diagnosis and treatment of viral, bacterial and seasonal fevers.'],
  ['Cold & Cough', 'Relief for cold, cough, throat pain and seasonal allergies.'],
  ['BP & Diabetes Care', 'Regular monitoring, medicines and lifestyle guidance.'],
  ['General Health Checkup', 'Routine checkups and preventive health advice.'],
  ['Infection Treatment', 'Care for common bacterial, viral and skin infections.'],
  ['Stomach & Digestion', 'Acidity, gas, loose motion, stomach pain and indigestion.'],
  ['Report Review', 'Upload your lab reports online — the doctor reviews and calls you.'],
  ['Phone Consultation', 'Consult from home for everyday health problems.'],
  ['Clinic Visit', 'In-person consultation at Bhankrota, Jaipur.'],
];

export default function Services() {
  usePageMeta(
    'Services — Dr. Gopal, General Physician Jaipur',
    'Fever treatment, cold & cough, BP & diabetes care, infection treatment, report review and phone consultation by Dr. Gopal, General Physician in Bhankrota, Jaipur.'
  );

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What Dr. Gopal treats"
        intro="Short, clear consultations for everyday health problems. If your condition needs a specialist, the doctor will guide you to the right one."
      />
      <section className="container-page py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, desc]) => (
            <article key={title} className="card !p-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 font-display text-lg text-brand-700" aria-hidden="true">℞</span>
              <h2 className="mt-3 font-semibold text-brand-900">{title}</h2>
              <p className="mt-1 text-sm text-ink/65">{desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/book-appointment" className="btn-primary">Book Appointment</Link>
          <Link to="/report-upload" className="btn-outline">Upload a Report</Link>
        </div>
      </section>
    </>
  );
}
