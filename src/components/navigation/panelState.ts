export type ActivePanel = 'menu' | 'contact' | null;

export type ContactTriggerOrigin = 'header' | 'menu';

export interface HeaderPanelState {
  readonly activePanel: ActivePanel;
  readonly contactOrigin: ContactTriggerOrigin | null;
}

export const INITIAL_HEADER_PANEL_STATE: HeaderPanelState = {
  activePanel: null,
  contactOrigin: null,
};

export function toggleMenuPanel(state: HeaderPanelState): HeaderPanelState {
  if (state.activePanel === 'menu') {
    return INITIAL_HEADER_PANEL_STATE;
  }
  return {
    activePanel: 'menu',
    contactOrigin: null,
  };
}

export function toggleHeaderContactPanel(state: HeaderPanelState): HeaderPanelState {
  if (state.activePanel === 'contact') {
    return INITIAL_HEADER_PANEL_STATE;
  }
  return {
    activePanel: 'contact',
    contactOrigin: 'header',
  };
}

export function selectMenuDestination(
  sectionId: string
): { readonly nextState: HeaderPanelState; readonly scrollTarget: string | null } {
  if (sectionId === 'contact') {
    return {
      nextState: {
        activePanel: 'contact',
        contactOrigin: 'menu',
      },
      scrollTarget: null,
    };
  }

  return {
    nextState: INITIAL_HEADER_PANEL_STATE,
    scrollTarget: sectionId,
  };
}
