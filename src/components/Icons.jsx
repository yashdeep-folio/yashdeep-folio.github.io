// Inline Lucide icons used across the site.
function Icon({ size = 24, className, children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// The site logo: a "Y" in a magnifying glass. Same drawing as public/favicon.svg.
export function LogoMark({ size = 36 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M45 45 57 57" stroke="#ed604b" strokeWidth="11" strokeLinecap="round" />
      <circle cx="28" cy="28" r="25" fill="#ed604b" />
      <path
        d="M17.5 16.5 28 29 38.5 16.5M28 29V41.5"
        fill="none"
        stroke="#180e0c"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 24 }) {
  return (
    <Icon size={size} className="lucide lucide-arrow-up-right">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </Icon>
  );
}

export function DownloadIcon({ size = 14 }) {
  return (
    <Icon size={size} className="lucide lucide-download">
      <path d="M12 15V3" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5" />
    </Icon>
  );
}

export function MenuIcon({ size = 24 }) {
  return (
    <Icon size={size} className="lucide lucide-menu">
      <path d="M4 12h16" />
      <path d="M4 18h16" />
      <path d="M4 6h16" />
    </Icon>
  );
}

export function LinkedinIcon({ size = 15 }) {
  return (
    <Icon size={size} className="lucide lucide-linkedin">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </Icon>
  );
}

export function CheckIcon({ size = 15 }) {
  return (
    <Icon size={size} className="lucide lucide-check">
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}

export function MailIcon({ size = 15 }) {
  return (
    <Icon size={size} className="lucide lucide-mail">
      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
    </Icon>
  );
}
