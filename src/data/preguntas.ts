export type Pregunta = { q: string; a: string };
const L = {
  local: (t: string) => `<a href="/servicios/mudanzas-locales/">${t}</a>`,
  foranea: (t: string) => `<a href="/servicios/mudanzas-foraneas/">${t}</a>`,
  empaque: (t: string) => `<a href="/servicios/embalaje-y-empaque/">${t}</a>`,
  guarda: (t: string) => `<a href="/servicios/guardamuebles/">${t}</a>`,
  guia: (t: string) => `<a href="/guia-mudanza/">${t}</a>`,
  proceso: (t: string) => `<a href="/como-funciona/">${t}</a>`,
  contacto: (t: string) => `<a href="/contacto/">${t}</a>`,
};

export const PORTADA: Pregunta[] = [
  { q: '¿Qué servicios ofrece Mudanza24?', a: 'Mudanza24 ofrece cuatro servicios: mudanzas locales, mudanzas foráneas, embalaje y empaque, y guardamuebles.' },
  { q: '¿Cuál es la cobertura de Mudanza24?', a: 'Mudanza24 cuenta con cobertura nacional en México.' },
  { q: '¿Qué información conviene reunir antes de solicitar una mudanza?', a: 'Conviene tener lista la localidad de origen y destino, el tipo de servicio requerido, una relación aproximada de muebles y cajas, las condiciones de acceso y la fecha tentativa.' },
  { q: '¿Cómo puedo contactar a Mudanza24?', a: `Los datos de contacto oficiales de Mudanza24 se encuentran actualmente en preparación y se publicarán en la ${L.contacto('página de contacto')} del sitio.` },
  { q: '¿De qué depende el costo de una mudanza?', a: 'De la distancia, el volumen de muebles y cajas, los accesos en ambos inmuebles y los servicios que sumes, como empaque o guardamuebles. Por eso el inventario es lo primero que se pide para cotizar.' },
  { q: '¿Qué diferencia hay entre una mudanza local y una foránea?', a: `La ${L.local('mudanza local')} se hace dentro de la misma ciudad. La ${L.foranea('mudanza foránea')} une dos ciudades o estados, así que pide más protección en el empaque y una persona que reciba en el destino.` },
  { q: '¿Puedo contratar el empaque junto con el traslado?', a: `Sí. El ${L.empaque('embalaje y empaque')} es un servicio aparte que se puede sumar a un traslado local, a uno foráneo o a un resguardo.` },
  { q: '¿Qué hago si entrego mi casa antes de recibir la nueva?', a: `Puedes separar la salida de la llegada con un ${L.guarda('guardamuebles temporal')}. En el inventario marca qué se queda en resguardo y qué necesitas tener a la mano.` },
];

export const LOCALES: Pregunta[] = [
  { q: '¿Qué se considera una mudanza local?', a: 'El traslado de muebles y pertenencias entre dos domicilios de la misma ciudad o zona urbana, ya sea casa, departamento u oficina.' },
  { q: '¿Qué reviso en el edificio antes de una mudanza?', a: 'Pregunta a la administración en qué horario se permite cargar, si hay que apartar el elevador, si piden aviso por escrito y dónde puede estacionarse el vehículo.' },
  { q: '¿Cómo sé si un mueble pasa por la puerta o la escalera?', a: 'Mide el alto, el ancho y el fondo del mueble y compáralos con la parte más angosta del recorrido: puertas, vueltas de escalera, pasillos y cabina del elevador. Si no pasa, revisa si se puede desarmar.' },
  { q: '¿Conviene mudarse entre semana o en fin de semana?', a: 'Depende de tu edificio y de tu horario. Entre semana puede haber más tránsito; en fin de semana algunos edificios no permiten cargar. Pregunta primero qué días están permitidos.' },
  { q: '¿Tengo que vaciar los cajones de los muebles?', a: 'Es lo más seguro. Un mueble lleno pesa más, los cajones se abren al moverlo y el contenido puede dañarse. La ropa y los papeles viajan mejor en cajas etiquetadas.' },
  { q: '¿Cómo se prepara la mudanza de una oficina?', a: 'Asigna un número a cada lugar de trabajo y repítelo en su silla, equipo y cajas. Respalda la información antes de desconectar las computadoras y guarda los cables por equipo.' },
  { q: '¿Qué hago con las plantas y las mascotas?', a: 'Muévelas por tu cuenta y aparte de los muebles. Las mascotas están más tranquilas lejos de la carga, y las plantas necesitan aire y sujeción para no caerse.' },
  { q: '¿Quién debe estar presente el día de la mudanza?', a: 'Una persona que conozca el inventario en la salida y otra, o la misma, en la llegada. Así se revisa la lista en ambos puntos y se indica en qué cuarto va cada caja.' },
];

export const FORANEAS: Pregunta[] = [
  { q: '¿Qué es una mudanza foránea?', a: 'Es el traslado de muebles y pertenencias de una ciudad a otra, dentro del mismo estado o entre estados distintos.' },
  { q: '¿A qué estados llega Mudanza24?', a: 'La cobertura es nacional: abarca los 32 estados de México. Indica la ciudad de salida y la de llegada al pedir la cotización.' },
  { q: '¿El empaque debe ser distinto al de una mudanza local?', a: `Sí conviene reforzarlo. En carretera las cajas reciben vibración durante más tiempo, así que no deben quedar huecos ni piezas sueltas. Revisa cómo se protege cada material en ${L.empaque('embalaje y empaque')}.` },
  { q: '¿Qué me llevo conmigo en una mudanza a otra ciudad?', a: 'Identificaciones, escrituras o contrato, medicinas, llaves, dinero, joyas, cargadores y ropa para los primeros días. Nada de eso debe ir en las cajas.' },
  { q: '¿Qué pasa si llego antes o después que mis muebles?', a: `Acuerda quién recibe en el destino y ten su teléfono a la mano. Si el inmueble todavía no está disponible, el ${L.guarda('guardamuebles')} cubre el tiempo entre la salida y la entrega.` },
  { q: '¿Cómo compruebo que llegó todo?', a: `Con el inventario numerado. Marca cada bulto al cargar y vuelve a marcarlo al descargar; anota en ese momento lo que falte o llegue dañado. La ${L.guia('guía de mudanza')} explica cómo numerar las cajas.` },
  { q: '¿Qué conviene no trasladar?', a: 'Líquidos abiertos, comida perecedera, tanques de gas, solventes y otros inflamables. Regala, consume o entrega lo que no pueda viajar antes del día de la carga.' },
  { q: '¿Qué debe quedar por escrito antes del traslado?', a: 'Origen, destino, fecha, lista de bienes, servicios incluidos, forma de pago y qué procede si algo se pierde o se daña. Pide esos puntos por escrito con cualquier empresa de mudanzas.' },
];

export const EMPAQUE: Pregunta[] = [
  { q: '¿Qué diferencia hay entre embalaje y empaque?', a: 'El empaque es guardar los objetos en cajas. El embalaje es la protección que los cubre para el viaje: papel, burbuja, cartón, esquineros o película plástica.' },
  { q: '¿De qué tamaño deben ser las cajas?', a: 'Pequeñas para lo pesado, como libros y herramienta; medianas para cocina y juguetes; grandes solo para lo ligero, como cobijas y almohadas.' },
  { q: '¿Cómo se empacan los platos y los vasos?', a: 'Cada pieza envuelta por separado. Los platos van de canto, no acostados, y los vasos boca abajo. Rellena los huecos con papel hasta que nada se mueva al agitar la caja.' },
  { q: '¿Cómo protejo una pantalla de televisión?', a: 'Usa su caja original si la conservas. Si no, cubre la pantalla con una tela suave y cartón rígido, transpórtala de pie y no apoyes nada sobre el panel.' },
  { q: '¿Se puede usar periódico para envolver?', a: 'Sirve para rellenar huecos, pero la tinta mancha porcelana, telas claras y muebles. Para lo que toca la pieza usa papel blanco.' },
  { q: '¿Con cuánto tiempo empiezo a empacar?', a: 'Empieza por lo que no usas a diario: libros, adornos, ropa de otra temporada. Deja al final cocina, baño y cama. Una o dos semanas suelen bastar para un departamento si avanzas cada día.' },
  { q: '¿Qué hago con los tornillos de un mueble desarmado?', a: 'Guárdalos en una bolsa cerrada, escribe a qué mueble pertenecen y pégala a una de sus piezas. Toma una foto antes de desarmar; ayuda mucho al volver a montarlo.' },
  { q: '¿Cómo marco una caja frágil?', a: 'Escribe «frágil» en dos caras y dibuja una flecha que indique el lado de arriba. Marca así solo las cajas que de verdad lo son, para que el aviso se tome en cuenta.' },
];

export const GUARDA: Pregunta[] = [
  { q: '¿Qué es un guardamuebles?', a: 'Un espacio donde tus muebles y cajas quedan en resguardo por un tiempo, mientras terminas una obra, cambias de domicilio o esperas la entrega de otro inmueble.' },
  { q: '¿Qué puedo dejar en resguardo?', a: 'Muebles, cajas, ropa, libros, electrodomésticos limpios y secos, y artículos de temporada. Lleva contigo documentos, joyas y todo lo que puedas necesitar pronto.' },
  { q: '¿Qué no conviene guardar?', a: 'Comida, plantas, líquidos inflamables, tanques de gas y cualquier cosa húmeda. Atraen plagas, dañan lo que está alrededor o representan un riesgo.' },
  { q: '¿Cómo evito la humedad en los muebles guardados?', a: 'Limpia y deja secar todo por completo. Cubre la madera y la tela con materiales que dejen pasar el aire; el plástico cerrado por mucho tiempo atrapa la humedad.' },
  { q: '¿Cómo se guarda un refrigerador o una lavadora?', a: 'Vacíos, desconectados, limpios y secos. Deja la puerta entreabierta para que circule el aire y drena la manguera de la lavadora.' },
  { q: '¿Cómo encuentro después una caja en particular?', a: 'Numera las cajas y anota el contenido de cada número en una lista que se quede contigo. Pon al frente lo que quizá necesites antes.' },
  { q: '¿El guardamuebles sirve durante una remodelación?', a: 'Sí. Sacar los muebles de las habitaciones en obra los protege del polvo y deja libre el espacio de trabajo. Regresan cuando la obra está terminada y limpia.' },
  { q: '¿Qué pregunto antes de contratar un resguardo?', a: 'Cuánto dura, cómo se amplía el plazo, cómo se piden cosas antes de tiempo, qué cubre si hay daños y cómo se entregan los bienes al terminar. Pide las respuestas por escrito.' },
];

export const PROCESO_FAQ: Pregunta[] = [
  { q: '¿Cuál es el primer paso para organizar una mudanza?', a: `Hacer la lista de lo que se va. Con el ${L.guia('inventario por habitación')} sabes cuánto espacio ocupan tus cosas y qué servicios necesitas.` },
  { q: '¿Con cuánta anticipación conviene planear?', a: 'En cuanto tengas una fecha probable. Para una mudanza local conviene tener al menos un par de semanas; para una foránea, un mes da margen para empacar, avisar en los edificios y coordinar la entrega.' },
  { q: '¿Necesito saber el número exacto de cajas para cotizar?', a: 'No. Basta una estimación por habitación y la lista completa de muebles grandes, que son los que definen el espacio.' },
  { q: '¿Ayudan las fotos para cotizar?', a: 'Sí. Una foto por habitación, otra de los muebles grandes y otra de escaleras, pasillos y entrada aclaran más que una descripción.' },
  { q: '¿Quién desarma y arma los muebles?', a: 'Acláralo al pedir la cotización y anótalo mueble por mueble. Es una de las tareas que más se dan por supuestas y que más retrasan la carga.' },
  { q: '¿Qué pasa si agrego cosas después de cotizar?', a: 'Avisa antes del día de la carga. Un mueble o varias cajas más cambian el espacio necesario y pueden modificar la cotización.' },
  { q: '¿Qué reviso el día de la descarga?', a: 'Que cada número del inventario haya llegado, que los muebles grandes estén en buen estado y que las cajas queden en el cuarto que marca su etiqueta.' },
  { q: '¿Se puede hacer una mudanza por etapas?', a: `Sí. Puedes mover primero una parte y dejar el resto en ${L.guarda('guardamuebles')} hasta que el nuevo domicilio esté listo. Lleva una lista para cada etapa.` },
];

export const GUIA_FAQ: Pregunta[] = [
  { q: '¿Qué va en la caja de primer día?', a: 'Artículos de aseo, una muda de ropa y lo que usarás antes de abrir las demás cajas.' },
  { q: '¿Dónde conviene poner la etiqueta?', a: 'En dos caras visibles, con el número de caja y la habitación de destino.' },
  { q: '¿Cuándo considerar el guardamuebles?', a: 'Cuando debes desocupar el inmueble antes de que puedas recibir los muebles en el siguiente.' },
  { q: '¿Por qué habitación empiezo?', a: 'Por la que menos uses: bodega, cuarto de visitas o estudio. La cocina y el baño se dejan al final porque los necesitas hasta el último día.' },
  { q: '¿Qué hago con lo que ya no quiero?', a: 'Sepáralo antes de empacar en tres grupos: vender, donar y desechar. Cada cosa que no viaja es espacio que no tienes que cargar ni pagar.' },
  { q: '¿Qué servicios debo cambiar de domicilio?', a: 'Luz, agua, gas, internet y banco, además de avisar en la escuela, el trabajo y a quien te envíe paquetes. Haz la lista con unas semanas de margen.' },
  { q: '¿Cuándo desconecto el refrigerador?', a: 'Un día antes, ya vacío, para que se descongele y seque. En el nuevo domicilio déjalo reposar de pie unas horas antes de conectarlo; el manual de tu equipo indica cuánto.' },
  { q: '¿Qué reviso antes de cerrar la casa que dejo?', a: 'Clósets, detrás de las puertas, azotea, patio y buzón. Cierra las llaves de agua y gas, apaga la luz, toma fotos de cómo la entregas y junta todas las llaves.' },
];
