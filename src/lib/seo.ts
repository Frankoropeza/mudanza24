// Único emisor de datos estructurados: un solo @graph por página, armado con lo que la página muestra.
import { CONTACT, SERVICIOS, SITE } from '../config/site';
import type { NombreFoto } from '../data/fotos';
import type { Pregunta } from '../data/preguntas';

export type Miga = { texto: string; href?: string };
const negocio = `${SITE.url}/#organization`;
const sinEtiquetas = (html: string) => html.replace(/<[^>]+>/g, '');

/** JSON seguro dentro de <script>: un «<» no puede cerrar la etiqueta. */
export const serializeJsonLd = (datos: unknown) => JSON.stringify(datos).replace(/</g, '\\u003c');

export function grafo(o: { url: string; titulo: string; descripcion: string; migas: Miga[]; preguntas?: Pregunta[]; servicio?: string; foto?: NombreFoto }) {
  const servicio = SERVICIOS.find((s) => s.href === o.servicio);
  return serializeJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MovingCompany', 'Organization'], '@id': negocio, name: SITE.nombre, url: `${SITE.url}/`,
        description: SITE.descripcion, areaServed: { '@type': 'Country', name: 'México' },
        ...(CONTACT.phone && { telephone: `+52${CONTACT.phone}` }), ...(CONTACT.email && { email: CONTACT.email }),
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: 'Servicios de Mudanza24',
          itemListElement: SERVICIOS.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nombre, url: SITE.url + s.href } })),
        },
      },
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.nombre, url: `${SITE.url}/`, inLanguage: 'es-MX', publisher: { '@id': negocio } },
      { '@type': 'WebPage', '@id': `${o.url}#webpage`, url: o.url, name: o.titulo, description: o.descripcion, inLanguage: 'es-MX', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': negocio }, ...(o.foto && { primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE.url}/images/${o.foto}.avif`, width: 1536, height: 1024 } }) },
      ...(o.migas.length ? [{
        '@type': 'BreadcrumbList', '@id': `${o.url}#breadcrumb`,
        itemListElement: o.migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.texto, item: m.href ? SITE.url + m.href : o.url })),
      }] : []),
      ...(servicio ? [{
        '@type': 'Service', '@id': `${o.url}#service`, name: servicio.nombre, serviceType: servicio.nombre, description: o.descripcion, url: o.url,
        provider: { '@id': negocio }, areaServed: { '@type': 'Country', name: 'México' },
      }] : []),
      ...(o.preguntas ? [{
        '@type': 'FAQPage', '@id': `${o.url}#faq`,
        mainEntity: o.preguntas.map((p) => ({ '@type': 'Question', name: p.q, acceptedAnswer: { '@type': 'Answer', text: sinEtiquetas(p.a) } })),
      }] : []),
    ],
  });
}
