// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'embalaje', titular: 'Menos golpes y rayaduras', apoyo: 'Protección según peso, superficie y fragilidad.', ancla: 'Embalaje y empaque', href: '/servicios/embalaje-y-empaque/', alt: 'Dos personas envuelven una cómoda con cobija y película', producto: /(?:^|-)(?:foraneas|como-funciona)/ },
  { id: 'guardamuebles', titular: 'Si las fechas no coinciden', apoyo: 'Tus muebles esperan en resguardo temporal.', ancla: 'Guardamuebles temporal', href: '/servicios/guardamuebles/', alt: 'Comedor y sofá cubiertos sobre tarimas en una bodega', producto: /(?:^|-)(?:locales)/ },
  { id: 'foraneas', titular: 'De una ciudad a otra', apoyo: 'Traslados con cobertura nacional.', ancla: 'Mudanzas foráneas', href: '/servicios/mudanzas-foraneas/', alt: 'Cajas y muebles sujetos con correas dentro de un camión', producto: /(?:^|-)(?:guardamuebles)/ },
  { id: 'locales', titular: 'Misma ciudad, otra casa', apoyo: 'Para casa, departamento u oficina.', ancla: 'Mudanzas locales', href: '/servicios/mudanzas-locales/', alt: 'Dos cargadores trasladan un sofá cubierto', producto: /(?:^|-)(?:guia)/ },
  { id: 'guia', titular: 'Empaca por categorías', apoyo: 'Checklist con las tareas en orden.', ancla: 'Guía de mudanza', href: '/guia-mudanza/', alt: 'Una mujer cierra una caja de mudanza con cinta', producto: /(?:^|-)(?:embalaje)/ },
];

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
