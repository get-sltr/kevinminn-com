import { readFile, stat } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';

const source = await readFile(new URL('../../src/pages/color-me-color-you.astro', import.meta.url), 'utf8');
const navSource = await readFile(new URL('../../src/components/Nav.astro', import.meta.url), 'utf8');

describe('Color Me, Color You page', () => {
  it('carries the brand name and tagline', () => {
    expect(source).toContain('/assets/ventures/colorme-logo.png');
    expect(source).toContain('A colorful world beyond the lines.');
  });

  it('shows both books with their covers', async () => {
    for (const [title, cover] of [
      ['The Fox Who Dreamed Too Big', 'colorme-fox-cover.jpg'],
      ['A Little Bear on a Rainy Day', 'colorme-bear-cover.jpg'],
    ]) {
      expect(source).toContain(title);
      expect(source).toContain(`/assets/ventures/${cover}`);
      await expect(stat(new URL(`../../public/assets/ventures/${cover}`, import.meta.url))).resolves.toBeTruthy();
    }
  });

  it('links the fox book to its Amazon listing without tracking', () => {
    expect(source).toContain("href: 'https://www.amazon.com/dp/B0HV23XN28',");
    expect(source).not.toContain('ref_=');
  });

  it('is reachable from the nav as its own destination', () => {
    expect(navSource).toContain("href: '/color-me-color-you'");
    expect(navSource).toContain("key: 'colorme'");
    expect(source).toContain('activePage="colorme"');
  });

  it('carries no em dashes', () => {
    expect(source).not.toContain('—');
  });
});
