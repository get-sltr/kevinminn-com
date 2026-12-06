import { readFile, stat } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';

const source = await readFile(new URL('../../src/pages/amani-health.astro', import.meta.url), 'utf8');
const navSource = await readFile(new URL('../../src/components/Nav.astro', import.meta.url), 'utf8');

describe('Amani Health page', () => {
  it('presents the company as Amani Health Inc.', () => {
    expect(source).toContain('Amani Health Inc.');
    expect(source).toContain('<div class="eyebrow">Company</div>');
    expect(source).toContain('https://amanihealth.tech');
  });

  it('keeps the plain product name on the product itself', async () => {
    expect(source).toContain("name: 'Amani',");
    expect(source).toContain('/assets/ventures/amani-logo.png');
    await expect(
      stat(new URL('../../public/assets/ventures/amani-logo.png', import.meta.url)),
    ).resolves.toBeTruthy();
  });

  it('is reachable from the nav as its own destination', () => {
    expect(navSource).toContain("href: '/amani-health'");
    expect(navSource).toContain("key: 'amani'");
    expect(source).toContain('activePage="amani"');
  });

  it('carries no em dashes', () => {
    expect(source).not.toContain('—');
  });
});
