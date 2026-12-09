import type { Project } from '../../types';

export interface ProjectArchitectureDiagramProps {
  readonly project: Project;
}

export function ProjectArchitectureDiagram({
  project,
}: ProjectArchitectureDiagramProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-medium)] border border-line bg-surface p-4 sm:p-6">
      {project.artworkKind === 'dansowaa' && (
        <svg
          viewBox="0 0 760 220"
          className="h-auto w-full select-none"
          role="img"
          aria-label={project.artworkLabel}
        >
          <g fill="none" stroke="var(--line)" strokeWidth="1.3">
            <line x1="210" y1="110" x2="290" y2="110" />
            <line x1="470" y1="110" x2="530" y2="72" />
            <line x1="470" y1="110" x2="530" y2="148" />
          </g>
          <g>
            <rect x="30" y="64" width="180" height="92" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
            <text x="50" y="98" fill="var(--ink)" fontSize="14" fontWeight="600">GitHub Actions</text>
            <text x="50" y="124" fill="var(--ink-secondary)" fontSize="12">Keyless OIDC trust</text>

            <rect x="290" y="54" width="180" height="112" rx="12" fill="var(--surface-raised)" stroke="var(--accent)" />
            <text x="310" y="92" fill="var(--ink)" fontSize="14" fontWeight="600">Terraform + SSM</text>
            <text x="310" y="118" fill="var(--ink-secondary)" fontSize="12">Provisioning &amp; checks</text>

            <rect x="530" y="34" width="200" height="68" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
            <text x="550" y="64" fill="var(--ink)" fontSize="13.5" fontWeight="600">CloudFront + S3</text>
            <text x="550" y="84" fill="var(--ink-secondary)" fontSize="11.5">Edge &amp; static assets</text>

            <rect x="530" y="118" width="200" height="68" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
            <text x="550" y="148" fill="var(--ink)" fontSize="13.5" fontWeight="600">Amazon EC2</text>
            <text x="550" y="168" fill="var(--ink-secondary)" fontSize="11.5">Health-checked host</text>
          </g>
        </svg>
      )}

      {project.artworkKind === 'avora' && (
        <svg
          viewBox="0 0 760 220"
          className="h-auto w-full select-none"
          role="img"
          aria-label={project.artworkLabel}
        >
          <rect x="24" y="22" width="490" height="176" rx="14" fill="var(--surface-secondary)" fillOpacity="0.45" stroke="var(--line)" strokeDasharray="4 4" />
          <text x="44" y="48" fill="var(--ink-secondary)" fontSize="12" fontWeight="500">AWS VPC &amp; Subnets (Terraform)</text>

          <g fill="none" stroke="var(--line)" strokeWidth="1.3">
            <line x1="220" y1="118" x2="278" y2="92" />
            <line x1="220" y1="118" x2="278" y2="146" />
            <line x1="490" y1="118" x2="546" y2="72" />
            <line x1="490" y1="118" x2="546" y2="148" />
          </g>

          <rect x="44" y="76" width="176" height="84" rx="12" fill="var(--surface-raised)" stroke="var(--accent)" />
          <text x="64" y="112" fill="var(--ink)" fontSize="13.5" fontWeight="600">Load Balancer</text>
          <text x="64" y="134" fill="var(--ink-secondary)" fontSize="11.5">ALB ingress routing</text>

          <rect x="278" y="64" width="212" height="108" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="298" y="96" fill="var(--ink)" fontSize="13.5" fontWeight="600">Auto Scaling Group</text>
          <text x="298" y="120" fill="var(--ink-secondary)" fontSize="12">Managed EC2 instances</text>

          <rect x="546" y="34" width="190" height="68" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="566" y="64" fill="var(--ink)" fontSize="13.5" fontWeight="600">Private Amazon S3</text>
          <text x="566" y="84" fill="var(--ink-secondary)" fontSize="11.5">Private object storage</text>

          <rect x="546" y="118" width="190" height="68" rx="12" fill="var(--surface-raised)" stroke="var(--accent)" />
          <text x="566" y="148" fill="var(--ink)" fontSize="13.5" fontWeight="600">Systems Manager</text>
          <text x="566" y="168" fill="var(--ink-secondary)" fontSize="11.5">Managed access, no SSH</text>
        </svg>
      )}

      {project.artworkKind === 'n8n' && (
        <svg
          viewBox="0 0 760 220"
          className="h-auto w-full select-none"
          role="img"
          aria-label={project.artworkLabel}
        >
          <rect x="30" y="24" width="700" height="172" rx="14" fill="var(--surface-secondary)" fillOpacity="0.45" stroke="var(--line)" strokeDasharray="4 4" />
          <text x="52" y="50" fill="var(--ink-secondary)" fontSize="12" fontWeight="500">Amazon EC2 · Docker Compose · GitHub OIDC &amp; IAM</text>

          <line x1="340" y1="118" x2="420" y2="118" stroke="var(--accent)" strokeWidth="1.5" />

          <rect x="60" y="74" width="280" height="90" rx="12" fill="var(--surface-raised)" stroke="var(--accent)" />
          <text x="84" y="112" fill="var(--ink)" fontSize="14" fontWeight="600">n8n Workflow Engine</text>
          <text x="84" y="136" fill="var(--ink-secondary)" fontSize="12">Containerized automation host</text>

          <rect x="420" y="74" width="280" height="90" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="444" y="112" fill="var(--ink)" fontSize="14" fontWeight="600">PostgreSQL Database</text>
          <text x="444" y="136" fill="var(--ink-secondary)" fontSize="12">Persistent workflow storage</text>
        </svg>
      )}

      {project.artworkKind === 'taskflow' && (
        <svg
          viewBox="0 0 760 220"
          className="h-auto w-full select-none"
          role="img"
          aria-label={project.artworkLabel}
        >
          <g fill="none" stroke="var(--line)" strokeWidth="1.3">
            <line x1="175" y1="88" x2="215" y2="88" />
            <line x1="375" y1="88" x2="415" y2="88" />
            <line x1="565" y1="88" x2="600" y2="88" />
            <line x1="490" y1="130" x2="490" y2="152" strokeDasharray="3 3" />
          </g>

          <rect x="25" y="48" width="150" height="80" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="43" y="84" fill="var(--ink)" fontSize="13.5" fontWeight="600">CloudFront</text>
          <text x="43" y="106" fill="var(--ink-secondary)" fontSize="11.5">Edge delivery</text>

          <rect x="215" y="48" width="160" height="80" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="233" y="84" fill="var(--ink)" fontSize="13.5" fontWeight="600">API Gateway</text>
          <text x="233" y="106" fill="var(--ink-secondary)" fontSize="11.5">+ Cognito auth</text>

          <rect x="415" y="48" width="150" height="80" rx="12" fill="var(--surface-raised)" stroke="var(--accent)" />
          <text x="433" y="84" fill="var(--ink)" fontSize="13.5" fontWeight="600">AWS Lambda</text>
          <text x="433" y="106" fill="var(--ink-secondary)" fontSize="11.5">Serverless compute</text>

          <rect x="600" y="48" width="135" height="80" rx="12" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="618" y="84" fill="var(--ink)" fontSize="13.5" fontWeight="600">DynamoDB</text>
          <text x="618" y="106" fill="var(--ink-secondary)" fontSize="11.5">NoSQL store</text>

          <rect x="330" y="152" width="320" height="48" rx="10" fill="var(--surface-raised)" stroke="var(--line)" />
          <text x="350" y="181" fill="var(--ink-secondary)" fontSize="12">Amazon CloudWatch · Invocation &amp; error metrics</text>
        </svg>
      )}
    </div>
  );
}
