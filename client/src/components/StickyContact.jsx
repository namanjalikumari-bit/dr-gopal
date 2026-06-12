import { DOCTOR, CALL_LINK, WHATSAPP_LINK } from '../data/doctor.js';

export default function StickyContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 animate-fade-in">
      <a
        href={WHATSAPP_LINK()}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp Dr. Gopal on ${DOCTOR.phone}`}
        className="grid h-[52px] w-[52px] place-items-center rounded-full bg-wa text-white shadow-card transition-transform hover:scale-105 motion-safe:animate-pulse-soft"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3.2-.5s0-.4 0-.5L9.6 8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.2.8 3 .7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.2-.3-.2-.5-.4Z" />
        </svg>
      </a>
      <a
        href={CALL_LINK}
        aria-label={`Call Dr. Gopal on ${DOCTOR.phone}`}
        className="grid h-[52px] w-[52px] place-items-center rounded-full bg-brand-700 text-white shadow-card transition-transform hover:scale-105 active:scale-95"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
        </svg>
      </a>
      <a
        href={`mailto:${DOCTOR.email}`}
        aria-label={`Email Dr. Gopal at ${DOCTOR.email}`}
        className="grid h-[52px] w-[52px] place-items-center rounded-full bg-brand-900 text-white shadow-card transition-transform hover:scale-105 active:scale-95"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </a>
    </div>
  );
}
