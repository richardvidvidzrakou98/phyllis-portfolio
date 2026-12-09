import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contactLinks,
  optionalSocialLinks,
  profile,
  projects,
  skillGroups,
} from './index';

test('profile contains authoritative identity, concise credential, and contact fields', () => {
  assert.equal(profile.name, 'Phyllis Ofosu Danso');
  assert.equal(profile.credential, 'AWS Certified Cloud Practitioner');
  assert.equal(profile.editorialStatement, 'From product thinking to cloud engineering.');
  assert.equal(profile.location, 'Accra, Ghana');
  assert.equal(profile.email, 'dansophyllis4@gmail.com');
  assert.equal(profile.phone, '+233 20 523 2877');
  assert.equal(profile.portraitPath, '/images/portrait/phyllis.webp');
});

test('projects match the four verified cloud and DevOps builds without fabricated URLs', () => {
  assert.deepEqual(
    projects.map((project) => project.id),
    ['dansowaa', 'avora', 'n8n', 'taskflow']
  );
  for (const project of projects) {
    assert.equal(project.coverPath, `/images/projects/${project.id}.webp`);
    assert.equal(project.repositoryUrl, undefined);
    assert.equal(project.liveUrl, undefined);
    assert.equal(project.image, undefined);
    assert.ok(project.implementedFeatures.length > 0);
    assert.ok(project.technologies.length > 0);
  }
});

test('skills and contact links preserve verified entries without fabricated socials', () => {
  assert.equal(skillGroups.length, 5);
  assert.equal(contactLinks.length, 3);
  assert.equal(optionalSocialLinks.length, 0);
});
