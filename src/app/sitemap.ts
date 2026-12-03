import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/entite';

/**
 * Pages de Créno lui-même. Les pages de prise de rendez-vous des garages
 * (/[slug]) restent publiques et indexables, mais ne sont pas listées ici :
 * les y ajouter est un choix à faire avec chaque garage.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ['/', 1],
    ['/cgu', 0.3],
    ['/confidentialite', 0.3],
    ['/mentions', 0.3],
  ];
  return pages.map(([path, priority]) => ({
    url: `${SITE}${path}`,
    changeFrequency: 'monthly' as const,
    priority,
  }));
}
