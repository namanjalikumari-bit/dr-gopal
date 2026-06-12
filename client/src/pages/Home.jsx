import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import Reveal from '../components/Reveal.jsx';
import { DOCTOR, CALL_LINK, WHATSAPP_LINK, REVIEWS } from '../data/doctor.js';
import heroPhoto from '../assets/dr-gopal-hero.jpg';
import whitecoatPhoto from '../assets/dr-gopal-whitecoat.jpg';

const trustBadges = ['MBBS Qualified', 'General Physician', 'Report Review', 'Phone Consultation'];

const whyChoose = [
  ['Qualified & Experienced', 'MBBS doctor with 2.5 years of clinical experience in general medicine and patient care.'],
  ['Patient-First Approach', 'Careful listening, clear explanations and simple, correct treatment for everyday problems.'],
  ['Easy Online Booking', 'Book a clinic visit or phone consultation in under 2 minutes — payment optional.'],
  ['Report Review Support', 'Upload your lab reports online and get them reviewed with a callback.'],
];

const services = [
  ['🤒', 'Fever Treatment', 'Diagnosis and care for viral, bacterial and seasonal fevers.'],
  ['🤧', 'Cold & Cough', 'Relief for cold, cough, throat pain and seasonal allergies.'],
  ['💓', 'BP Monitoring', 'Regular blood pressure checks, medicines and guidance.'],
  ['🩸', 'Diabetes Care', 'Monitoring, medicines and lifestyle support for diabetes.'],
  ['🦠', 'Infection Treatment', 'Care for common bacterial, viral and skin infections.'],
  ['🩺', 'General Checkup', 'Routine checkups and preventive health advice.'],
  ['📄', 'Report Review', 'Upload lab reports online — the doctor reviews and calls back.'],
  ['📞', 'Phone Consultation', 'Consult from home for everyday health problems.'],
];

export default function Home() {
  usePageMeta(
    'Dr. Gopal — MBBS General Physician in Bhankrota, Jaipur | Book Appointment',
    'Dr. Gopal, MBBS General Physician in Bhankrota, Jaipur. Treatment for fever, cold & cough, BP, diabetes and infections. Book clinic visit or online doctor consultation.'
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-in-up">
            <p className="eyebrow">General Physician · Bhankrota, Jaipur</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-brand-900 sm:text-5xl">
              Dr. Gopal
              <span className="mt-2 block text-xl font-medium text-ink/70 sm:text-2xl">
                MBBS · General Physician
              </span>
              <span className="mt-1 block text-base font-medium text-brand-700 sm:text-lg">
                {DOCTOR.experience} Experience
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-ink/75">
              Friendly, careful treatment for everyday health problems — fever, cold &amp; cough,
              BP, diabetes, infections and general health checkups. Visit the clinic or consult on
              a phone call from home.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/book-appointment" className="btn-primary transition-transform hover:-translate-y-0.5 active:scale-95">Book Appointment</Link>
              <a href={CALL_LINK} className="btn-outline transition-transform hover:-translate-y-0.5 active:scale-95">Call Now</a>
              <a href={WHATSAPP_LINK()} target="_blank" rel="noreferrer" className="btn-whatsapp transition-transform hover:-translate-y-0.5 active:scale-95">
                WhatsApp Now
              </a>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm text-brand-800">
              <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
              Consultation fee: ₹{DOCTOR.fee} — payment optional at booking
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {trustBadges.map((b, i) => (
                <li
                  key={b}
                  className="inline-flex animate-fade-in-up items-center gap-1.5 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-medium text-brand-800 shadow-sm"
                  style={{ animationDelay: `${150 + i * 100}ms` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Doctor photo card */}
          <div className="relative mx-auto w-full max-w-md animate-slide-in-right">
            <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card transition-shadow hover:shadow-xl">
              <img
                src={heroPhoto}
                alt="Dr. Gopal MBBS General Physician Jaipur"
                className="h-72 w-full object-cover sm:h-80"
                width="1000"
                height="750"
              />
              <div className="p-6">
                <p className="font-display text-xl font-semibold text-brand-900">{DOCTOR.name}</p>
                <p className="text-sm text-ink/70">{DOCTOR.qualification} · {DOCTOR.specialization}</p>
                <p className="text-sm text-ink/60">Associated with {DOCTOR.workplace}</p>
                <dl className="mt-4 space-y-2 border-t border-dashed border-brand-200 pt-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink/60">Consultation</dt>
                    <dd className="font-medium text-right">Clinic · Phone Call · Report Review</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink/60">Fee</dt>
                    <dd className="font-medium">₹{DOCTOR.fee} (optional at booking)</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Dr. Gopal */}
      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="order-2 lg:order-1">
            <Reveal as="p" className="eyebrow">Why Choose Dr. Gopal</Reveal>
            <Reveal as="h2" delay={80} className="mt-2 font-display text-2xl font-semibold text-brand-900 sm:text-3xl">
              Professional care, close to home
            </Reveal>
            <Reveal as="p" delay={140} className="mt-3 max-w-xl text-ink/75">
              Dr. Gopal focuses on clear communication and practical treatment, so you understand
              what's wrong and what to do about it — without unnecessary tests or visits.
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {whyChoose.map(([title, sub], i) => (
                <Reveal key={title} delay={150 + i * 80} className="card !p-5 transition-shadow hover:shadow-xl">
                  <p className="font-semibold text-brand-800">{title}</p>
                  <p className="mt-1 text-sm text-ink/65">{sub}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal visibleClassName="animate-fade-in" className="order-1 mx-auto w-full max-w-sm lg:order-2">
            <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-card transition-shadow hover:shadow-xl">
              <img
                src={whitecoatPhoto}
                alt="Dr. Gopal in clinic, MBBS General Physician"
                className="h-80 w-full object-cover sm:h-96"
                loading="lazy"
                width="700"
                height="933"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Reveal as="p" className="eyebrow">Services</Reveal>
              <Reveal as="h2" delay={80} className="mt-2 font-display text-2xl font-semibold text-brand-900 sm:text-3xl">
                Everyday health, handled properly
              </Reveal>
            </div>
            <Link to="/services" className="btn-outline !py-2.5 transition-transform hover:-translate-y-0.5">All services</Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([icon, title, desc], i) => (
              <Reveal
                key={title}
                delay={(i % 4) * 80}
                className="card !p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-xl" aria-hidden="true">
                  {icon}
                </span>
                <p className="mt-3 font-semibold text-brand-900">{title}</p>
                <p className="mt-1 text-sm text-ink/65">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page py-12 sm:py-16">
        <Reveal as="p" className="eyebrow">Patient Reviews</Reveal>
        <Reveal as="h2" delay={80} className="mt-2 font-display text-2xl font-semibold text-brand-900 sm:text-3xl">
          What patients say
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((r, i) => (
            <Reveal
              key={r.text}
              as="figure"
              delay={120 + i * 90}
              className="card !p-5 transition-shadow hover:shadow-xl"
            >
              <div className="flex gap-0.5 text-brand-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.9 6.3 6.9.8-5 4.7 1.3 6.8L12 17l-6.1 3.6L7.2 13.9l-5-4.7 6.9-.8L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-3 text-sm text-ink/80">“{r.text}”</blockquote>
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink/50">
                {r.name}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-12 sm:pb-16">
        <Reveal visibleClassName="animate-fade-in-up" className="rounded-2xl bg-brand-700 px-6 py-10 text-center sm:px-12 sm:py-12">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Ready to feel better?
          </h2>
          <p className="mt-2 text-brand-50/90">
            Book a clinic visit or phone consultation with Dr. Gopal — quick, simple and confidential.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/book-appointment" className="btn-primary !bg-white !text-brand-800 transition-transform hover:!bg-brand-50 hover:-translate-y-0.5 active:scale-95">
              Book Appointment
            </Link>
            <a href={CALL_LINK} className="btn-outline !border-white !text-white transition-transform hover:!bg-brand-800 hover:-translate-y-0.5 active:scale-95">
              Call Now
            </a>
            <a href={WHATSAPP_LINK()} target="_blank" rel="noreferrer" className="btn-whatsapp transition-transform hover:-translate-y-0.5 active:scale-95">
              WhatsApp Now
            </a>
          </div>
        </Reveal>
      </section>

      {/* Emergency note */}
      <section className="container-page pb-4">
        <p className="rounded-2xl border border-saffron/30 bg-saffron/10 px-5 py-4 text-sm text-ink/80">
          <strong>Emergency?</strong> This website is for appointment booking and general
          consultation support only. In case of emergency, please visit the nearest hospital
          immediately.
        </p>
      </section>
    </>
  );
}
