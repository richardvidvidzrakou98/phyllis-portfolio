import type { Project } from '../types';

export const projects: readonly Project[] = [
  {
    id: 'dansowaa',
    number: '01',
    title: 'Dansowaa',
    category: 'AWS Deployment & CI/CD',
    artworkKind: 'dansowaa',
    artworkLabel: 'Conceptual architecture: Terraform provisioning & OIDC CI/CD flow',
    coverPath: '/images/projects/dansowaa.webp',
    coverAlt: 'Art-directed cover artwork for Dansowaa AWS Deployment and CI/CD project',
    shortDescription:
      'Terraform-provisioned AWS infrastructure paired with keyless GitHub Actions deployment workflows.',
    overview:
      'A practical AWS infrastructure and deployment automation project demonstrating Terraform provisioning and secure CI/CD workflows.',
    implementedFeatures: [
      'Provisioned AWS infrastructure with Terraform across EC2, S3 and CloudFront.',
      'Built GitHub Actions deployment workflows.',
      'Configured GitHub OIDC and AWS Systems Manager for secure, keyless deployment.',
      'Implemented backend health checks.',
    ],
    technologies: [
      'AWS EC2',
      'S3',
      'CloudFront',
      'Terraform',
      'GitHub Actions',
      'GitHub OIDC',
      'Systems Manager',
    ],
    infrastructureComponents: ['Amazon EC2', 'Amazon S3', 'Amazon CloudFront'],
    deploymentApproach:
      'Automated GitHub Actions pipelines authenticating via GitHub OIDC and coordinating deployment steps through AWS Systems Manager.',
    securityConsiderations: [
      'Keyless federation between GitHub Actions and AWS using GitHub OIDC instead of long-lived access keys.',
      'Deployment execution handled via AWS Systems Manager.',
    ],
    monitoringDetails: [
      'Implemented backend health checks to verify service readiness.',
    ],
  },
  {
    id: 'avora',
    number: '02',
    title: 'Avora',
    category: 'AWS Infrastructure',
    artworkKind: 'avora',
    artworkLabel: 'Conceptual architecture: VPC networking, ALB, Auto Scaling & SSM',
    coverPath: '/images/projects/avora.webp',
    coverAlt: 'Art-directed cover artwork for Avora AWS Infrastructure project',
    shortDescription:
      'AWS networking, load balancing, auto-scaling compute and private storage provisioned via Terraform.',
    overview:
      'A practical infrastructure project focused on AWS networking, load balancing, compute provisioning and managed instance administration.',
    implementedFeatures: [
      'Provisioned a VPC and subnets using Terraform.',
      'Provisioned EC2 infrastructure.',
      'Configured an Application Load Balancer.',
      'Configured an Auto Scaling Group.',
      'Configured private S3 storage.',
      'Managed instances using Systems Manager without SSH.',
    ],
    technologies: [
      'Terraform',
      'AWS VPC',
      'EC2',
      'Application Load Balancer',
      'Auto Scaling',
      'S3',
      'Systems Manager',
    ],
    infrastructureComponents: [
      'AWS VPC & Subnets',
      'Application Load Balancer',
      'Auto Scaling Group & EC2',
      'Private Amazon S3',
    ],
    deploymentApproach:
      'Infrastructure-as-code provisioning of VPC networking, load-balanced compute, and private S3 storage with Terraform.',
    securityConsiderations: [
      'Private S3 storage configuration.',
      'Managed instance administration via AWS Systems Manager without exposing SSH access.',
    ],
    monitoringDetails: [
      'Application Load Balancer and Auto Scaling Group health coordination across EC2 compute.',
    ],
  },
  {
    id: 'n8n',
    number: '03',
    title: 'n8n',
    category: 'DevOps Deployment',
    artworkKind: 'n8n',
    artworkLabel: 'Conceptual architecture: Containerized n8n & PostgreSQL on EC2',
    coverPath: '/images/projects/n8n.webp',
    coverAlt: 'Art-directed cover artwork for n8n DevOps Deployment project',
    shortDescription:
      'Containerized n8n and PostgreSQL deployment on Amazon EC2 with IAM, OIDC and Systems Manager.',
    overview: 'A containerized deployment of n8n and PostgreSQL on Amazon EC2.',
    implementedFeatures: [
      'Deployed n8n and PostgreSQL using Docker Compose.',
      'Configured GitHub OIDC and IAM access.',
      'Used Systems Manager for remote administration without SSH.',
    ],
    technologies: [
      'Amazon EC2',
      'Docker',
      'Docker Compose',
      'PostgreSQL',
      'IAM',
      'GitHub OIDC',
      'Systems Manager',
    ],
    infrastructureComponents: ['Amazon EC2', 'Docker Compose', 'n8n', 'PostgreSQL'],
    deploymentApproach:
      'Multi-container service orchestration using Docker Compose on Amazon EC2 with GitHub OIDC-backed automation.',
    securityConsiderations: [
      'Scoped IAM access paired with GitHub OIDC authentication.',
      'Remote instance administration through AWS Systems Manager without SSH.',
    ],
    monitoringDetails: [
      'Managed service supervision across containerized n8n and PostgreSQL processes.',
    ],
  },
  {
    id: 'taskflow',
    number: '04',
    title: 'TaskFlow',
    category: 'Serverless AWS Application',
    artworkKind: 'taskflow',
    artworkLabel: 'Conceptual architecture: Managed serverless AWS services',
    coverPath: '/images/projects/taskflow.webp',
    coverAlt: 'Art-directed cover artwork for TaskFlow Serverless AWS Application project',
    shortDescription:
      'Integrated serverless application architecture across Lambda, API Gateway, DynamoDB, Cognito and CloudFront.',
    overview:
      'A practical serverless application project demonstrating the integration of managed AWS services.',
    implementedFeatures: [
      'Configured a serverless architecture using AWS Lambda.',
      'Integrated API Gateway and DynamoDB.',
      'Configured Cognito authentication.',
      'Used CloudFront.',
      'Monitored invocation and error metrics using CloudWatch.',
    ],
    technologies: [
      'AWS Lambda',
      'API Gateway',
      'DynamoDB',
      'Cognito',
      'CloudFront',
      'CloudWatch',
    ],
    infrastructureComponents: [
      'Amazon CloudFront',
      'Amazon Cognito',
      'Amazon API Gateway',
      'AWS Lambda',
      'Amazon DynamoDB',
    ],
    deploymentApproach:
      'Event-driven integration of managed AWS serverless compute, edge delivery, API routing, authentication, and NoSQL storage.',
    securityConsiderations: [
      'User authentication handled through Amazon Cognito.',
      'Managed API gateway and edge delivery via CloudFront.',
    ],
    monitoringDetails: [
      'Tracked Lambda invocation and error metrics through Amazon CloudWatch.',
    ],
  },
];
