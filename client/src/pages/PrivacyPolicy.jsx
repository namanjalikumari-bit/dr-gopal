import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';

export default function PrivacyPolicy() {
  usePageMeta('Privacy Policy — Dr. Gopal Clinic', 'How Dr. Gopal’s clinic website collects, uses and protects your personal and health information.');

  const sections = [
    ['What we collect', 'When you book an appointment, upload a report or send a message, we collect the details you provide: name, age, gender, phone number, email (if given), symptoms and any report files you upload.'],
    ['How we use it', 'Your information is used only to manage your consultation — confirming appointments, reviewing reports and contacting you on phone or WhatsApp. We do not sell or share your data with third parties for marketing.'],
    ['Health information', 'Symptoms and medical reports are sensitive health information. Only Dr. Gopal and authorised clinic staff can access them, through a password-protected admin panel.'],
    ['Storage & security', 'Data is stored in a secured database. Report files are stored on the clinic’s server. Reasonable technical safeguards such as access control, input validation and rate limiting are in place.'],
    ['Your rights', 'You may ask us to correct or delete your information at any time. Call or WhatsApp the clinic number, or email us, and we will act on your request.'],
    ['Updates', 'This policy may be updated as the website improves. The latest version will always be available on this page.'],
  ];

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy Policy" intro="Last updated: June 2026" />
      <section className="container-page max-w-3xl space-y-6 py-10">
        {sections.map(([h, p]) => (
          <div key={h}>
            <h2 className="font-display text-lg font-semibold text-brand-900">{h}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{p}</p>
          </div>
        ))}
      </section>
    </>
  );
}
