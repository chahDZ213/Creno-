/**
 * Identité publique de Créno pour les moteurs de recherche.
 *
 * Les `@id` sont ceux du graphe publié sur https://montappli.com : la même
 * application, le même studio et le même fondateur portent partout le même
 * identifiant, ce qui permet de relier creno.montappli.com, la fiche
 * montappli.com/apps/creno/ et la page du développeur. Ne pas les modifier.
 *
 * Rien d'inventé : ni note, ni avis, ni nombre de garages clients.
 */

/** Adresse de production : les URL canoniques ne dépendent d'aucune variable. */
export const SITE = 'https://creno.montappli.com';

export const MONTAPPLI = {
  site: 'https://montappli.com/',
  organisation: 'https://montappli.com/#organization',
  fondateur: 'https://montappli.com/founder/#person',
  pageFondateur: 'https://montappli.com/founder/',
  pageApplication: 'https://montappli.com/apps/creno/',
  application: 'https://montappli.com/apps/creno/#app',
} as const;

export const FONDATEUR = 'Chahine Meftout';

export const DESCRIPTION =
  'Une page de prise de rendez-vous pour votre garage : le client indique les travaux, sa plaque et ses créneaux préférés, et vous confirmez en dix secondes depuis votre téléphone.';

export function grapheCreno() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': MONTAPPLI.application,
        name: 'Créno',
        alternateName: 'Creno',
        url: `${SITE}/`,
        description: DESCRIPTION,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (web browser)',
        inLanguage: 'fr',
        audience: { '@type': 'BusinessAudience', audienceType: 'Garages automobiles indépendants' },
        subjectOf: { '@type': 'WebPage', url: MONTAPPLI.pageApplication },
        creator: { '@id': MONTAPPLI.fondateur },
        author: { '@id': MONTAPPLI.fondateur },
        publisher: { '@id': MONTAPPLI.organisation },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'Créno',
        inLanguage: 'fr',
        publisher: { '@id': MONTAPPLI.organisation },
        about: { '@id': MONTAPPLI.application },
      },
      {
        '@type': 'Person',
        '@id': MONTAPPLI.fondateur,
        name: FONDATEUR,
        jobTitle: 'Founder & Software Developer',
        url: MONTAPPLI.pageFondateur,
        worksFor: { '@id': MONTAPPLI.organisation },
      },
      {
        '@type': 'Organization',
        '@id': MONTAPPLI.organisation,
        name: 'montappli',
        url: MONTAPPLI.site,
        founder: { '@id': MONTAPPLI.fondateur },
      },
    ],
  };
}
