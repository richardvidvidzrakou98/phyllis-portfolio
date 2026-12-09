export type ThemeMode = 'light' | 'dark';

export interface Profile {
  readonly name: string;
  readonly monogram: string;
  readonly credential: string;
  readonly editorialStatement: string;
  readonly supportingNarrative: string;
  readonly summary: string;
  readonly careerStageNote: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string;
  readonly portraitPath: string;
  readonly portraitAlt: string;
}

export interface TechnicalSkillGroup {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly string[];
}

export type ProjectArtworkKind = 'dansowaa' | 'avora' | 'n8n' | 'taskflow';

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
}

export interface Project {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly category: string;
  readonly artworkKind: ProjectArtworkKind;
  readonly artworkLabel: string;
  readonly coverPath: string;
  readonly coverAlt: string;
  readonly shortDescription: string;
  readonly overview: string;
  readonly implementedFeatures: readonly string[];
  readonly technologies: readonly string[];
  readonly infrastructureComponents: readonly string[];
  readonly deploymentApproach: string;
  readonly securityConsiderations: readonly string[];
  readonly monitoringDetails: readonly string[];
  readonly image?: ProjectImage;
  readonly repositoryUrl?: string;
  readonly liveUrl?: string;
}

export type ContactLinkKind = 'email' | 'phone' | 'location' | 'linkedin' | 'github' | 'website';

export interface ContactLink {
  readonly id: string;
  readonly label: string;
  readonly kind: ContactLinkKind;
  readonly href?: string;
  readonly displayValue: string;
}

export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly title: string;
  readonly description: string;
  readonly themeStorageKey: string;
  readonly expectedPortraitPath: string;
  readonly expectedProjectCovers: Readonly<Record<ProjectArtworkKind, string>>;
  readonly expectedTechnologiesDirectory: string;
  readonly sections: readonly NavigationItem[];
}
