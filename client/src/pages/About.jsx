import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { DOCTOR, CALL_LINK } from '../data/doctor.js';
import aboutPhoto from '../assets/dr-gopal-about.jpg';

const specializations = [
  'Fever Treatment',
  'Cold & Cough',
  'Infection Management',
  'BP Monitoring',
  'Diabetes Care',
  'General Health Consultation',
  'Report Review',
];

const quickFacts = [
  ['Qualification', DOCTOR.qualification],
  ['Experience', `${DOCTOR.experience} of clinical practice`],
  ['Specialization', DOCTOR.specialization],
  ['Location', DOCTOR.address],
  ['Phone', DOCTOR.phone],
  ['Email', DOCTOR.email],
];

export default function About() {
  usePageMeta(
    'About Dr. Gopal — MBBS General Physician, Jaipur',
    'Know about Dr. Gopal, MBBS General Physician with 2.5 years of experience, associated with Geetanjali Medical College, consulting at Bhankrota, Jaipur.'
  );

  return (
    <>
      <PageHeader
        eyebrow="About Doctor"
        title="Dr. Gopal, MBBS"
        intro="A general physician who believes most health problems get better with timely attention, clear explanation and simple, correct treatment."
      />
      <section className="container-page grid gap-8 py-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card animate-fade-in lg:hidden">
            <img
              src={aboutPhoto}
              alt="Dr. Gopal MBBS General Physician Jaipur"
              className="h-64 w-full object-cover"
              loading="lazy"
              width="800"
              height="600"
            />
          </div>

          <Reveal as="h2" className="font-display text-xl font-semibold text-brand-900">Doctor Introduction</Reveal>
          <p className="text-ink">
            Dr. Gopal is an MBBS General Physician with {DOCTOR.experience} of experience in
            general diagnosis and patient care. He specializes in:
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {specializations.map((s, i) => (
              <Reveal
                key={s}
                as="li"
                delay={i * 60}
                className="flex items-center gap-2 rounded-xl border border-brand-100 bg-mist px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-brand-50"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-brand-700 text-xs font-bold text-white" aria-hidden="true">+</span>
                {s}
              </Reveal>
            ))}
          </ul>
          <p className="text-ink">
            He is currently associated with {DOCTOR.workplace}, while also providing private
            consultation in {DOCTOR.address}.
          </p>
          <p className="text-ink">
            For patients who cannot visit the clinic, phone consultations are available. For
            report review, you can upload your report on this website and the doctor will check it
            and call you back.
          </p>
          <Link to="/book-appointment" className="btn-primary mt-2 transition-transform hover:-translate-y-0.5 active:scale-95">Book Appointment</Link>
        </div>
        <aside className="h-fit space-y-6">
          <div className="hidden overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card animate-fade-in lg:block">
            <img
              src={aboutPhoto}
              alt="Dr. Gopal MBBS General Physician Jaipur"
              className="h-72 w-full object-cover"
              loading="lazy"
              width="800"
              height="600"
            />
          </div>
          <div className="card">
            <Reveal as="p" className="eyebrow">Quick facts</Reveal>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              {quickFacts.map(([dt, dd], i) => (
                <Reveal
                  key={dt}
                  as="div"
                  delay={i * 70}
                  className="rounded-xl border border-brand-100 bg-mist p-3 transition-colors hover:bg-brand-50"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink/55">{dt}</dt>
                  {dt === 'Phone' ? (
                    <dd className="mt-1 break-words font-medium text-ink">
                      <a href={CALL_LINK} className="hover:text-brand-700">{dd}</a>
                    </dd>
                  ) : dt === 'Email' ? (
                    <dd className="mt-1 break-all font-medium text-ink">
                      <a href={`mailto:${dd}`} className="hover:text-brand-700">{dd}</a>
                    </dd>
                  ) : (
                    <dd className="mt-1 font-medium text-ink">{dd}</dd>
                  )}
                </Reveal>
              ))}
            </dl>
          </div>
        </aside>
      </section>
    </>
  );
}
