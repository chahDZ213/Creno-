import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/entite';

/**
 * Sans ce fichier, /robots.txt tombait sur la route publique /[slug] et
 * répondait 404 avec une page d'erreur.
 *
 * L'atelier, la connexion, l'installation et le suivi client portent une
 * balise noindex : ils restent explorables pour que les robots la lisent.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
