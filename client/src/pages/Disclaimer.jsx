import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';

export default function Disclaimer() {
  usePageMeta('Medical Disclaimer — Dr. Gopal Clinic', 'Medical disclaimer for Dr. Gopal’s appointment booking website.');

  return (
    <>
      <PageHeader eyebrow="Legal" title="Medical Disclaimer" />
      <section className="container-page max-w-3xl space-y-4 py-10 text-sm leading-relaxed text-ink/80">
        <p className="rounded-2xl border border-saffron/30 bg-saffron/10 px-5 py-4 font-medium text-ink">
          This website is for appointment booking and general consultation support only. In case of
          emergency, please visit the nearest hospital immediately.
        </p>
        <p>
          Information on this website is provided for general awareness and does not replace an
          in-person medical examination. A diagnosis and prescription can only be given after the
          doctor has properly assessed the patient.
        </p>
        <p>
          Phone consultations and report reviews are suitable for routine, non-emergency problems.
          If your symptoms are severe — such as chest pain, breathing difficulty, heavy bleeding,
          unconsciousness or a very high fever — do not wait for an online response. Go to the
          nearest hospital or call emergency services.
        </p>
        <p>
          Please take medicines only as prescribed, and inform the doctor about allergies, existing
          conditions and any medicines you already take.
        </p>
      </section>
    </>
  );
}
