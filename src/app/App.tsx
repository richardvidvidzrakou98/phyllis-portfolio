import { MotionConfig } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import { FloatingNav } from '../components/navigation/FloatingNav';
import {
  INITIAL_HEADER_PANEL_STATE,
  selectMenuDestination,
  toggleHeaderContactPanel,
  toggleMenuPanel,
  type HeaderPanelState,
} from '../components/navigation/panelState';
import { ProjectDetailOverlay } from '../components/overlays/ProjectDetailOverlay';
import { useReducedMotion } from '../hooks';
import { ThemeProvider } from '../providers/ThemeProvider';
import { ContactSection } from '../sections/contact/ContactSection';
import { HeroSection } from '../sections/introduction/HeroSection';
import { ProjectsSection } from '../sections/projects/ProjectsSection';
import { ToolkitSection } from '../sections/technologies/ToolkitSection';
import type { Project } from '../types';

function PortfolioShell() {
  const reducedMotion = useReducedMotion();
  const [panelState, setPanelState] = useState<HeaderPanelState>(
    INITIAL_HEADER_PANEL_STATE
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const contactTriggerRef = useRef<HTMLButtonElement>(null);
  const projectTriggerRef = useRef<HTMLElement | null>(null);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) {
        return;
      }
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [reducedMotion]
  );

  const handleReturnHome = useCallback(() => {
    setPanelState(INITIAL_HEADER_PANEL_STATE);
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const handleToggleMenu = useCallback(() => {
    setPanelState((prev) => toggleMenuPanel(prev));
  }, []);

  const handleToggleContact = useCallback(() => {
    setPanelState((prev) => toggleHeaderContactPanel(prev));
  }, []);

  const handleSelectMenuSection = useCallback(
    (sectionId: string) => {
      const { nextState, scrollTarget } = selectMenuDestination(sectionId);
      setPanelState(nextState);
      if (scrollTarget) {
        requestAnimationFrame(() => {
          scrollToSection(scrollTarget);
        });
      }
    },
    [scrollToSection]
  );

  const handleDismissPanel = useCallback(
    (restoreFocus = false) => {
      const closingPanel = panelState.activePanel;
      setPanelState(INITIAL_HEADER_PANEL_STATE);
      if (!restoreFocus || closingPanel === null) {
        return;
      }
      requestAnimationFrame(() => {
        if (closingPanel === 'menu') {
          menuTriggerRef.current?.focus({ preventScroll: true });
        } else {
          contactTriggerRef.current?.focus({ preventScroll: true });
        }
      });
    },
    [panelState.activePanel]
  );

  const handleOpenProject = useCallback(
    (project: Project, triggerElement: HTMLElement | null) => {
      setPanelState(INITIAL_HEADER_PANEL_STATE);
      projectTriggerRef.current = triggerElement;
      setSelectedProject(project);
    },
    []
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      projectTriggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <FloatingNav
        activePanel={panelState.activePanel}
        menuTriggerRef={menuTriggerRef}
        contactTriggerRef={contactTriggerRef}
        onReturnHome={handleReturnHome}
        onToggleMenu={handleToggleMenu}
        onToggleContact={handleToggleContact}
        onSelectMenuSection={handleSelectMenuSection}
        onDismissPanel={handleDismissPanel}
      />

      <main id="main-content" className="safe-area-inset">
        <HeroSection onExploreWork={() => scrollToSection('projects')} />
        <ProjectsSection onOpenProject={handleOpenProject} />
        <ToolkitSection />
      </main>

      <ContactSection onBackToTop={handleReturnHome} />

      <ProjectDetailOverlay
        project={selectedProject}
        onClose={handleCloseProject}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <PortfolioShell />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
