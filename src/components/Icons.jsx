const base = { width: 26, height: 26, viewBox: "0 0 24 24", "aria-hidden": true };

export const WhatsAppIcon = (p) => (
  <svg {...base} {...p} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.4l-4.5 1.1z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.4-2.1-1-1 .7c-1-.4-1.9-1.3-2.3-2.3l.7-1-1-2.1L9 8.5z" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = (p) => (
  <svg {...base} {...p} fill="currentColor">
    <path d="M13.5 21v-7.5h2.6l.5-3h-3.1V8.7c0-.9.3-1.5 1.6-1.5h1.6V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.1H7.6v3h2.9V21h3z" />
  </svg>
);

export const InstagramIcon = (p) => (
  <svg {...base} {...p} fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const PhoneIcon = (p) => (
  <svg {...base} {...p} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

export const MailIcon = (p) => (
  <svg {...base} {...p} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
);
