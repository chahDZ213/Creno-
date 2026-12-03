import { describe, expect, it } from 'vitest';
import { grapheCreno, MONTAPPLI, SITE } from '@/lib/entite';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

type Noeud = Record<string, unknown> & { '@type': string; '@id'?: string };

describe('référencement', () => {
  const noeuds = grapheCreno()['@graph'] as Noeud[];

  it('reprend les identifiants publiés sur montappli.com', () => {
    expect(MONTAPPLI.application).toBe('https://montappli.com/apps/creno/#app');
    expect(MONTAPPLI.fondateur).toBe('https://montappli.com/founder/#person');
    expect(MONTAPPLI.organisation).toBe('https://montappli.com/#organization');
  });

  it('relie l’application à son créateur, sans référence pendante', () => {
    const ids = new Set(noeuds.map((n) => n['@id']));
    const app = noeuds.find((n) => n['@type'] === 'WebApplication')!;
    expect(app.creator).toEqual({ '@id': MONTAPPLI.fondateur });
    expect(app.publisher).toEqual({ '@id': MONTAPPLI.organisation });
    const refs = JSON.stringify(noeuds).match(/\{"@id":"[^"]+"\}/g) ?? [];
    for (const r of refs) expect(ids.has(JSON.parse(r)['@id'])).toBe(true);
    expect(JSON.stringify(noeuds)).not.toMatch(/aggregateRating|"review"/);
  });

  it('expose un robots.txt et un sitemap sur le domaine de production', () => {
    expect(robots().sitemap).toBe(`${SITE}/sitemap.xml`);
    const urls = sitemap().map((e) => e.url);
    expect(urls[0]).toBe(`${SITE}/`);
    for (const u of urls) {
      expect(u.startsWith(SITE)).toBe(true);
      expect(u).not.toMatch(/\/(app|connexion|installation|suivi)(\/|$)/);
    }
  });
});
