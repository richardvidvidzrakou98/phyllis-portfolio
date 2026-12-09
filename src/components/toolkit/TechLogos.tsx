export type TechLogoId =
  | 'aws'
  | 'terraform'
  | 'github-actions'
  | 'docker'
  | 'linux'
  | 'postgresql'
  | 'nginx'
  | 'figma';

export function TechLogo({ id, className = 'h-7 w-7' }: { readonly id: TechLogoId; readonly className?: string }) {
  switch (id) {
    case 'aws':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 17.5C6.3 17.5 4.5 15.8 4.5 13.7C4.5 11.8 5.9 10.2 7.8 9.9C8.6 7.1 11.2 5 14.3 5C17.9 5 20.8 7.7 21.1 11.2C23.1 11.6 24.5 13.3 24.5 15.3C24.5 17.4 22.8 19 20.7 19"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 22.5C11.4 26 19.6 26.2 25.5 22.2"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M23.2 21.5L26.2 21.8L25.4 24.7"
            stroke="var(--accent)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'terraform':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <polygon points="5,5 12,9 12,16.5 5,12.5" fill="var(--accent)" fillOpacity="0.88" />
          <polygon points="13.5,9.5 20.5,13.5 20.5,21 13.5,17" fill="currentColor" fillOpacity="0.82" />
          <polygon points="22,9.5 29,5.5 29,13 22,17" fill="currentColor" fillOpacity="0.48" />
          <polygon points="13.5,18.5 20.5,22.5 20.5,29.5 13.5,25.5" fill="var(--accent)" fillOpacity="0.65" />
        </svg>
      );
    case 'github-actions':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="9.5" cy="9" r="3" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="9.5" cy="23" r="3" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="22.5" cy="16" r="3.5" stroke="var(--accent)" strokeWidth="2" />
          <path
            d="M9.5 12V20M12.3 10.3L19.4 14.3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="13" width="4" height="3.5" rx="0.6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13" y="13" width="4" height="3.5" rx="0.6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="18" y="13" width="4" height="3.5" rx="0.6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="13" y="8.5" width="4" height="3.5" rx="0.6" stroke="var(--accent)" strokeWidth="1.5" />
          <path
            d="M4.5 18.5H24.5C26 18.5 27.5 17.5 28.2 16C26.7 15.8 25.5 16.2 24.8 17C24 22.8 19.5 26 13.5 26C8.2 26 4.8 22.8 4.5 18.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4.5" y="6.5" width="23" height="19" rx="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M10 13.5L13.5 16.5L10 19.5"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="15.5"
            y1="19.5"
            x2="21.5"
            y2="19.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9.5" rx="9" ry="3.8" stroke="var(--accent)" strokeWidth="1.9" />
          <path
            d="M7 9.5V22.5C7 24.6 11 26.3 16 26.3C21 26.3 25 24.6 25 22.5V9.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M7 16C7 18.1 11 19.8 16 19.8C21 19.8 25 18.1 25 16"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'nginx':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <polygon
            points="16,4.5 26.5,10.5 26.5,21.5 16,27.5 5.5,21.5 5.5,10.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 20.5V11.5L20.5 20.5V11.5"
            stroke="var(--accent)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M12.5 5.5H16V12.5H12.5C10.6 12.5 9 10.9 9 9C9 7.1 10.6 5.5 12.5 5.5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M16 5.5H19.5C21.4 5.5 23 7.1 23 9C23 10.9 21.4 12.5 19.5 12.5H16V5.5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12.5 12.5H16V19.5H12.5C10.6 19.5 9 17.9 9 16C9 14.1 10.6 12.5 12.5 12.5Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="19.5" cy="16" r="3.5" stroke="var(--accent)" strokeWidth="1.9" />
          <path d="M12.5 19.5H16V23C16 24.9 14.4 26.5 12.5 26.5C10.6 26.5 9 24.9 9 23C9 21.1 10.6 19.5 12.5 19.5Z" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}
