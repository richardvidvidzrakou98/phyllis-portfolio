import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_HEADER_PANEL_STATE,
  selectMenuDestination,
  toggleHeaderContactPanel,
  toggleMenuPanel,
} from './panelState';

test('toggleMenuPanel toggles menu and never keeps contact open', () => {
  const opened = toggleMenuPanel(INITIAL_HEADER_PANEL_STATE);
  assert.deepEqual(opened, { activePanel: 'menu', contactOrigin: null });

  const closed = toggleMenuPanel(opened);
  assert.deepEqual(closed, INITIAL_HEADER_PANEL_STATE);

  const fromContact = toggleMenuPanel({
    activePanel: 'contact',
    contactOrigin: 'header',
  });
  assert.deepEqual(fromContact, { activePanel: 'menu', contactOrigin: null });
});

test('toggleHeaderContactPanel opens contact from header and closes when toggled again', () => {
  const opened = toggleHeaderContactPanel(INITIAL_HEADER_PANEL_STATE);
  assert.deepEqual(opened, { activePanel: 'contact', contactOrigin: 'header' });

  const fromMenu = toggleHeaderContactPanel({
    activePanel: 'menu',
    contactOrigin: null,
  });
  assert.deepEqual(fromMenu, { activePanel: 'contact', contactOrigin: 'header' });

  const closed = toggleHeaderContactPanel(opened);
  assert.deepEqual(closed, INITIAL_HEADER_PANEL_STATE);
});

test('selectMenuDestination switches cleanly to contact or triggers section scroll', () => {
  const toContact = selectMenuDestination('contact');
  assert.deepEqual(toContact.nextState, {
    activePanel: 'contact',
    contactOrigin: 'menu',
  });
  assert.equal(toContact.scrollTarget, null);

  const toProjects = selectMenuDestination('projects');
  assert.deepEqual(toProjects.nextState, INITIAL_HEADER_PANEL_STATE);
  assert.equal(toProjects.scrollTarget, 'projects');
});
