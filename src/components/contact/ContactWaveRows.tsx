import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { contactGroup, contactItem } from '../../config/motion';
import { contactLinks } from '../../content';
import { useReducedMotion } from '../../hooks';

export interface ContactWaveRowsProps {
  readonly isInteractive?: boolean;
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
    </motion.ul>
  );
}
