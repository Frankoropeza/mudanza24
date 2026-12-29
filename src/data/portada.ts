import type { NombreFoto } from './fotos';

export const RAZONES = [
  { t: 'Cuatro servicios en un mismo plan', d: 'Traslado local, traslado foráneo, empaque y guardamuebles se planean con el mismo inventario, sin repetir la información en cada etapa.', href: '/servicios/', ancla: 'Servicios de mudanza' },
  { t: 'Cobertura nacional', d: 'Puedes mudarte dentro de tu ciudad o de un estado a otro. Cambia la ruta, no la forma de organizar tus cosas.', href: '/servicios/mudanzas-foraneas/', ancla: 'Mudanzas foráneas entre estados' },
  { t: 'Un proceso que se entiende', d: 'Sabes qué se define en cada etapa, desde la lista de muebles hasta la descarga en el nuevo domicilio.', href: '/como-funciona/', ancla: 'Proceso de mudanza por etapas' },
  { t: 'Una guía para empacar con orden', d: 'La lista de tareas te dice qué separar, cómo etiquetar y qué llevar contigo el día del traslado.', href: '/guia-mudanza/', ancla: 'Checklist de mudanza' },
];

export const PROCESO: { t: string; foto: NombreFoto; d: string; href: string; ancla: string }[] = [
  { t: 'Levantamiento de necesidades', foto: 'proceso-mudanza-inventario', d: 'Define el origen y el destino. Anota qué muebles y cajas salen de cada habitación.', href: '/guia-mudanza/', ancla: 'Inventario por habitación' },
  { t: 'Definición de servicios', foto: 'servicios-mudanza-sala-empacada', d: 'Elige el traslado y decide si necesitas empaque o resguardo temporal.', href: '/servicios/', ancla: 'Servicios de traslado, empaque y resguardo' },
  { t: 'Preparación y empaque', foto: 'embalaje-comoda-cobija-esquineros', d: 'Protege las piezas y etiqueta las cajas antes de la carga.', href: '/servicios/embalaje-y-empaque/', ancla: 'Embalaje y empaque de muebles' },
  { t: 'Carga, traslado y descarga', foto: 'mudanza-foranea-carga-asegurada', d: 'Coordina la carga, el traslado y la descarga con quien recibirá las pertenencias.', href: '/como-funciona/', ancla: 'Etapas de una mudanza' },
];

/** Los 32 estados, agrupados por región: la cobertura es nacional. */
export const REGIONES = [
  { t: 'Norte', d: 'Baja California, Baja California Sur, Sonora, Chihuahua, Coahuila, Nuevo León, Tamaulipas, Sinaloa, Durango, Zacatecas y San Luis Potosí.' },
  { t: 'Occidente y Bajío', d: 'Jalisco, Nayarit, Colima, Michoacán, Aguascalientes, Guanajuato y Querétaro.' },
  { t: 'Centro', d: 'Ciudad de México, Estado de México, Hidalgo, Morelos, Puebla y Tlaxcala.' },
  { t: 'Sur y sureste', d: 'Guerrero, Oaxaca, Chiapas, Veracruz, Tabasco, Campeche, Yucatán y Quintana Roo.' },
];
