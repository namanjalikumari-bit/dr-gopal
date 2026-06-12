import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';

const faqs = [
  ['Is payment compulsory while booking?', 'No. You can book without payment. The consultation fee of ₹100 can also be paid by UPI at booking if you prefer, or directly at the clinic.'],
  ['How will my appointment be confirmed?', 'After you submit the form, Dr. Gopal’s team will contact you on WhatsApp or a phone call to confirm your slot.'],
  ['Can I consult without visiting the clinic?', 'Yes. Choose “Phone Call” while booking and the doctor will consult you on an audio call at the confirmed time.'],
  ['How does report review work?', 'Upload your report (PDF or photo, up to 5 MB) on the Report Upload page or while booking. The doctor reviews it from his panel and calls you to explain.'],
  ['What problems does the doctor treat?', 'Fever, cold & cough, BP, diabetes, infections, stomach problems and general health checkups. For specialist conditions, he will guide you to the right doctor.'],
  ['Is my information safe?', 'Yes. Your details are stored securely and used only to manage your consultation. See our Privacy Policy for details.'],
  ['What if it is an emergency?', 'This website is not for emergencies. Please visit the nearest hospital immediately.'],
];

export default function FAQ() {
  usePageMeta(
    'FAQ — Dr. Gopal, General Physician Jaipur',
    'Frequently asked questions about booking appointments, phone consultation, report review and fees at Dr. Gopal’s clinic, Bhankrota, Jaipur.'
  );

  return (
    <>
      <PageHeader eyebrow="FAQ" title="Common questions" />
      <section className="container-page max-w-3xl space-y-3 py-10">
        {faqs.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-brand-100 bg-white p-5 shadow-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-900">
              {q}
              <span className="text-brand-600 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 text-sm text-ink/75">{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
