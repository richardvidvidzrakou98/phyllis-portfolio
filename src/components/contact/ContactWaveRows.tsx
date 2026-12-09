import { motion } from 'motion/react';
import { FileDown, Mail, MapPin, Phone } from 'lucide-react';
import { contactGroup, contactItem } from '../../config/motion';
import { contactLinks, optionalSocialLinks } from '../../content';
import { useReducedMotion } from '../../hooks';
import cvPdf from '../../assets/projects/PhyllisDanso_CV.pdf';

export interface ContactWaveRowsProps {
  readonly isInteractive?: boolean;
}

function SocialIcon({ id }: { readonly id: string }) {
  if (id === 'linkedin') {
    return <span className="text-sm font-bold leading-none" aria-hidden="true">in</span>;
  }

  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.54 1.04 1.54 1.04.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.5 9.5 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.91.68 1.84v2.73c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    );
  }

  return <span className="text-sm font-semibold leading-none" aria-hidden="true">𝕏</span>;
}

export function ContactWaveRows({ isInteractive = true }: ContactWaveRowsProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.ul
      variants={reducedMotion ? undefined : contactGroup}
      initial={reducedMotion ? undefined : 'hidden'}
      animate={reducedMotion ? undefined : 'visible'}
      exit={reducedMotion ? undefined : 'exit'}
      className="m-0 list-none p-0"
    >
      {contactLinks.map((item) => {
        const Icon =
          item.kind === 'email'
            ? Mail
            : item.kind === 'phone'
              ? Phone
              : MapPin;

        return (
          <motion.li
            key={item.id}
            variants={reducedMotion ? undefined : contactItem}
            className="contact-row-wrapper"
          >
            {item.href ? (
              <a
                href={item.href}
                tabIndex={isInteractive ? undefined : -1}
                className="contact-row group text-ink hover:text-accent transition-micro"
              >
                <Icon
                  className="contact-icon text-secondary group-hover:text-accent transition-micro"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span className="contact-row-content">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.displayValue}</span>
                </span>
              </a>
            ) : (
              <div className="contact-row text-ink">
                <Icon
                  className="contact-icon text-secondary"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div className="contact-row-content">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.displayValue}</span>
                </div>
              </div>
            )}
          </motion.li>
        );
      })}
      <motion.li
        variants={reducedMotion ? undefined : contactItem}
        className="contact-social-row"
        aria-label="Social media profiles"
      >
        {optionalSocialLinks.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            tabIndex={isInteractive ? undefined : -1}
            aria-label={`${item.label}: ${item.displayValue}`}
            title={item.label}
            className="contact-social-link touch-target transition-micro"
          >
            <SocialIcon id={item.id} />
          </a>
        ))}
      </motion.li>
      <motion.li
        variants={reducedMotion ? undefined : contactItem}
        className="contact-cv-row"
      >
        <a
          href={cvPdf}
          download="Phyllis-Danso-CV.pdf"
          tabIndex={isInteractive ? undefined : -1}
          className="contact-cv-link transition-micro"
        >
          <FileDown className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          <span>Get my CV</span>
        </a>
      </motion.li>
    </motion.ul>
  );
}
