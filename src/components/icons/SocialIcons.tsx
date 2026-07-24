export function VimeoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M22.396 7.164c-.1 2.187-1.627 5.184-4.581 8.992-3.055 3.978-5.64 5.968-7.752 5.968-1.31 0-2.415-1.21-3.317-3.628C5.803 15.201 5.09 11.62 4.02 10.34c-.202-.24-.87.221-2.006 1.386L1 10.635c1.243-1.09 2.466-2.18 3.67-3.27C6.301 5.902 7.523 5.03 8.334 4.955c1.966-.19 3.176 1.156 3.63 4.038.49 3.107 1.026 5.09 1.612 5.947.578.858 1.194.686 1.848-.517.652-1.203.979-2.107 1.011-2.713.09-.983-.288-1.475-1.11-1.475-.393 0-.798.09-1.216.267 1.176-3.85 3.425-5.72 6.748-5.61 2.464.075 3.626 1.67 3.559 4.271z" />
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M13.5 21v-8.2h2.75l.41-3.2h-3.16V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13C16.5 3.09 15.53 3 14.4 3c-2.35 0-3.96 1.44-3.96 4.08v2.52H7.68v3.2h2.76V21h3.06z" />
    </svg>
  );
}

export const SOCIAL_LINKS = [
  { label: "Vimeo", href: "https://vimeo.com/invave", Icon: VimeoIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/invave.film/",
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/invavefilm",
    Icon: FacebookIcon,
  },
];
