import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { getProject, projects, site, type Project } from '../data/projects';
import { TECH } from '../components/TechIcon';

const root = fileURLToPath(new URL('..', import.meta.url));
const publicDir = resolve(root, 'public');
const hasFile = (src: string) => existsSync(resolve(publicDir, src.replace(/^\//, '')));

const screensOf = (p: Project) => [
  ...(p.caseStudy ? p.caseStudy.screens.items : []),
  ...(p.snapshot ? p.snapshot.screens : []),
];

describe('project data', () => {
  it('has unique slugs and unique index numbers', () => {
    const slugs = projects.map((p) => p.slug);
    const numbers = projects.map((p) => p.number);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it('only uses known stack keys', () => {
    for (const p of projects) {
      for (const key of p.stack) {
        expect(TECH[key], `${p.slug}: unknown stack key ${key}`).toBeDefined();
      }
    }
  });

  it('points at real image files with real dimensions', () => {
    for (const p of projects) {
      expect(hasFile(p.image), `${p.slug} plate ${p.image}`).toBe(true);
      expect(hasFile(`/img/og/${p.slug}.jpg`), `${p.slug} Open Graph image`).toBe(true);
      for (const s of screensOf(p)) {
        expect(hasFile(s.src), `${p.slug} screen ${s.src}`).toBe(true);
        expect(s.width, `${p.slug} ${s.src} width`).toBeGreaterThan(0);
        expect(s.height, `${p.slug} ${s.src} height`).toBeGreaterThan(0);
      }
    }
  });

  it('gives each screen a unique figure number within its project', () => {
    for (const p of projects) {
      const figures = screensOf(p).map((s) => s.figure);
      expect(new Set(figures).size, p.slug).toBe(figures.length);
    }
  });

  it('has non-empty required copy', () => {
    for (const p of projects) {
      for (const key of ['name', 'type', 'status', 'summary', 'context', 'stage', 'next'] as const) {
        expect(p[key].trim().length, `${p.slug}.${key}`).toBeGreaterThan(0);
      }
      expect(p.tags.length, `${p.slug}.tags`).toBeGreaterThan(0);
      expect(p.work.length, `${p.slug}.work`).toBeGreaterThan(0);
    }
  });

  it('only links out over https', () => {
    for (const p of projects) {
      if (p.link) expect(p.link, p.slug).toMatch(/^https:\/\//);
    }
  });
});

describe('getProject', () => {
  it('finds every project by slug', () => {
    for (const p of projects) expect(getProject(p.slug)).toBe(p);
  });

  it('returns undefined for an unknown slug', () => {
    expect(getProject('not-a-project')).toBeUndefined();
  });
});

describe('app icons', () => {
  it('has the icon files the manifest references', () => {
    for (const file of [
      'public/icons/icon-192.png',
      'public/icons/icon-512.png',
      'app/icon.svg',
      'app/apple-icon.png',
    ]) {
      expect(existsSync(resolve(root, file)), file).toBe(true);
    }
  });
});

describe('site metadata', () => {
  it('has an absolute https url', () => {
    expect(site.url).toMatch(/^https:\/\//);
  });

  it('has the required identity fields', () => {
    for (const key of ['name', 'fullName', 'surname', 'role', 'title', 'description', 'email', 'location'] as const) {
      expect(site[key].trim().length, key).toBeGreaterThan(0);
    }
    expect(site.socials.length).toBeGreaterThan(0);
    expect(site.keywords.length).toBeGreaterThan(0);
  });

  it('points at a real CV', () => {
    expect(hasFile(site.cv), site.cv).toBe(true);
  });
});
