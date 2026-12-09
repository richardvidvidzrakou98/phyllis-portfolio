import type { SiteConfig } from '../types';

export const THEME_STORAGE_KEY = 'phyllis-portfolio-theme';

export const siteConfig: SiteConfig = {
  title: 'Phyllis Ofosu Danso — Cloud & DevOps Portfolio',
  description:
    'Personal portfolio of Phyllis Ofosu Danso, AWS Certified Cloud Practitioner with hands-on project experience provisioning AWS infrastructure with Terraform, automating deployments with GitHub Actions, and administering Linux-based environments.',
  themeStorageKey: THEME_STORAGE_KEY,
  expectedPortraitPath: '/images/portrait/phyllis.webp',
  expectedProjectCovers: {
    dansowaa: '/images/projects/dansowaa.webp',
    avora: '/images/projects/avora.webp',
    n8n: '/images/projects/n8n.webp',
    taskflow: '/images/projects/taskflow.webp',
  },
  expectedTechnologiesDirectory: '/images/technologies',
  sections: [
    { id: 'introduction', label: 'Introduction', href: '#introduction' },
    { id: 'projects', label: 'Selected projects', href: '#projects' },
    { id: 'technologies', label: 'Tools & technologies', href: '#technologies' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
};
