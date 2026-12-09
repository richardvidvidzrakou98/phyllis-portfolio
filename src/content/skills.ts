import type { TechnicalSkillGroup } from '../types';

export const skillGroups: readonly TechnicalSkillGroup[] = [
  {
    id: 'cloud-infrastructure',
    title: 'Cloud infrastructure',
    skills: [
      'AWS EC2',
      'S3',
      'CloudFront',
      'VPC',
      'IAM',
      'Systems Manager',
      'Lambda',
      'API Gateway',
      'DynamoDB',
      'Cognito',
      'CloudWatch',
    ],
  },
  {
    id: 'iac-cicd',
    title: 'Infrastructure as code and CI/CD',
    skills: ['Terraform', 'GitHub Actions', 'GitHub OIDC'],
  },
  {
    id: 'systems',
    title: 'Systems',
    skills: ['Linux', 'AWS CLI', 'Nginx', 'systemd', 'Systems Manager'],
  },
  {
    id: 'containers-databases',
    title: 'Containers and databases',
    skills: ['Docker', 'Docker Compose', 'PostgreSQL'],
  },
  {
    id: 'product-development',
    title: 'Product development',
    skills: ['User research', 'Competitor analysis', 'UI/UX', 'Figma'],
  },
];
