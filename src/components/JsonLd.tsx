/**
 * Données structurées JSON-LD, rendues côté serveur dans le HTML.
 * `<` est échappé pour qu'aucune chaîne ne puisse fermer la balise script.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
