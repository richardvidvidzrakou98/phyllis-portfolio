import type { ContactLink, Profile } from '../types';

export const profile: Profile = {
  name: 'Phyllis Ofosu Danso',
  monogram: 'PD',
  credential: 'AWS Certified Cloud Practitioner',
  editorialStatement: 'From product thinking to cloud engineering.',
  supportingNarrative:
    'I bring a product-focused perspective to cloud infrastructure, deployment automation and building reliable digital systems.',
  summary:
    'AWS Certified Cloud Practitioner with hands-on project experience provisioning AWS infrastructure with Terraform, automating deployments with GitHub Actions and administering Linux-based environments.',
  careerStageNote:
    'Currently building practical skills in cloud infrastructure, CI/CD and DevOps.',
  location: 'Accra, Ghana',
  email: 'dansophyllis4@gmail.com',
  phone: '+233 20 523 2877',
  portraitPath: '/images/portrait/phyllis.webp',
  portraitAlt: 'Portrait of Phyllis Ofosu Danso',
};

export const contactLinks: readonly ContactLink[] = [
  {
    id: 'email',
    label: 'Email',
    kind: 'email',
    href: 'mailto:dansophyllis4@gmail.com',
    displayValue: 'dansophyllis4@gmail.com',
  },
  {
    id: 'phone',
    label: 'Phone',
    kind: 'phone',
    href: 'tel:+233205232877',
    displayValue: '+233 20 523 2877',
  },
  {
    id: 'location',
    label: 'Location',
    kind: 'location',
    displayValue: 'Accra, Ghana',
  },
];

/**
 * Optional verified social profiles (LinkedIn, GitHub, etc.) may be added here
 * only if explicitly supplied.
 */
export const optionalSocialLinks: readonly ContactLink[] = [];
