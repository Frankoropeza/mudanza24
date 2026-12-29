/** Datos del negocio y navegación. Lo vacío no se muestra: al llenar un dato aparece solo en contacto y pie. */
export const SITE = {
  nombre: 'Mudanza24',
  url: 'https://mudanza24.com.mx',
  frase: 'Mudanzas en México con cobertura nacional',
  descripcion: 'Mudanza24 ofrece servicios de mudanzas locales, mudanzas foráneas, embalaje y empaque, y guardamuebles con cobertura nacional en México.',
};

export const CONTACT = {
  pendiente: 'Datos de contacto en preparación',
  phone: '', // 10 dígitos
  whatsapp: '', // 52 + 10 dígitos
  email: '',
  schedule: '',
};
export const telUrl = () => `tel:+52${CONTACT.phone}`;
export const waUrl = (texto = 'Hola, quiero cotizar una mudanza.') => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(texto)}`;

/** Canales de contacto; `href` solo existe cuando el dato está lleno. */
export const CANALES = [
  { canal: 'Teléfono', href: CONTACT.phone && telUrl(), texto: `Llamar al ${CONTACT.phone}` },
  { canal: 'WhatsApp', href: CONTACT.whatsapp && waUrl(), texto: 'Cotizar por WhatsApp' },
  { canal: 'Correo electrónico', href: CONTACT.email && `mailto:${CONTACT.email}`, texto: CONTACT.email },
];

import type { NombreFoto } from '../data/fotos';

export type Dibujo = 'cajas' | 'camion' | 'ruta' | 'empaque' | 'guarda';
export const SERVICIOS: { href: string; nombre: string; ancla: string; texto: string; foto: NombreFoto; fotoSecundaria: NombreFoto }[] = [
  { href: '/servicios/mudanzas-locales/', nombre: 'Mudanzas locales', ancla: 'Mudanzas locales para hogar y oficina', texto: 'Traslada muebles y cajas dentro de la misma ciudad. Revisa el acceso en ambos inmuebles antes de empacar.', foto: 'mudanza-local-traslado-sofa-protegido', fotoSecundaria: 'mudanza-local-elevador-diablito' },
  { href: '/servicios/mudanzas-foraneas/', nombre: 'Mudanzas foráneas', ancla: 'Mudanzas foráneas con cobertura nacional', texto: 'Organiza la salida y la recepción en ciudades distintas. Un inventario común ayuda a revisar la entrega.', foto: 'mudanza-foranea-camion-carretera', fotoSecundaria: 'mudanza-foranea-carga-asegurada' },
  { href: '/servicios/embalaje-y-empaque/', nombre: 'Embalaje y empaque', ancla: 'Embalaje y empaque para mudanzas', texto: 'Prepara cada pieza según su material. Separa la vajilla del menaje pesado e identifica las cajas frágiles.', foto: 'embalaje-platos-papel', fotoSecundaria: 'embalaje-comoda-cobija-esquineros' },
  { href: '/servicios/guardamuebles/', nombre: 'Guardamuebles', ancla: 'Guardamuebles para resguardo temporal', texto: 'Reserva para resguardo las pertenencias que aún no puedes recibir. Anótalas por separado de las que llevas contigo.', foto: 'guardamuebles-comedor-sofa-tarimas', fotoSecundaria: 'guardamuebles-cubrir-sofa' },
];

export const NAV = [
  { href: '/como-funciona/', texto: 'Cómo funciona' },
  { href: '/guia-mudanza/', texto: 'Guía de mudanza' },
  { href: '/contacto/', texto: 'Contacto' },
];
export const LEGAL = [
  { href: '/aviso-de-privacidad/', texto: 'Aviso de privacidad' },
  { href: '/sitemap-index.xml', texto: 'Mapa del sitio' },
];
export const SOCIAL: { href: string; nombre: string }[] = [];
