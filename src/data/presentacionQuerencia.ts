/**
 * Metadata de la presentación "Pedagogía de la Querencia" (Tomo II de la Colección MILC),
 * de elaboración propia y compuesta desde la versión 2.5 del libro.
 * Las citas son literales del libro; el generador vive en CEREBRO
 * (taller/presentaciones-milc-2026-12-23/).
 *
 * Las diapositivas viven en `public/presentaciones/querencia/slide-NN.webp`
 * (15 imágenes, 1920×1080), junto al PDF descargable.
 *
 * Cada entrada describe la diapositiva para:
 *  - Alt text accesible (lectores de pantalla)
 *  - Tooltip y caption visibles
 *  - Schema.org PresentationDigitalDocument
 */
import type { SlideMilc } from './presentacionMilc';

export const presentacionQuerencia = {
  titulo: 'Pedagogía de la Querencia',
  subtitulo:
    'Educar para conocer el territorio, dialogar con sus saberes y construir vínculos en libertad · Presentación del Tomo II de la Colección MILC, versión 2.5',
  autor: 'PhD. Alvaro Cardenas Orozco',
  institucion: 'I.E. Sor María Juliana · Cartago, Valle del Cauca',
  fecha: '2026',
  totalSlides: 15,
  archivoPdf: 'pedagogia-de-la-querencia.pdf',
  duracionEstimada: '12-15 minutos',
  licencia: 'CC BY-SA 4.0',
} as const;

export const slidesQuerencia: readonly SlideMilc[] = [
  {
    numero: 1,
    titulo: 'Pedagogía de la Querencia',
    descripcion:
      'Portada del Tomo II de la Colección MILC, Pedagogía de la Querencia, versión 2.5. Es el tomo del nosotros y responde a la pregunta «¿desde dónde?». Su autor es el Dr. Alvaro Cardenas Orozco, de la I.E. Sor María Juliana (Cartago, Valle del Cauca), y la obra circula en acceso abierto con licencia CC BY-SA 4.0.',
  },
  {
    numero: 2,
    titulo: 'La pregunta que dio origen al libro',
    descripcion:
      'La introducción parte de una pregunta que persiguió al autor durante años en el aula. El Tomo I se ocupó del yo que atiende; este pasa al nosotros que pertenece. La querencia es el vínculo afectivo y de pertenencia con un lugar, y el libro le pone un límite claro: «no se califica cuánto ama alguien su tierra ni si decide quedarse».',
  },
  {
    numero: 3,
    titulo: 'Una escuela que se cree el mundo entero',
    descripcion:
      'Capítulos 1 a 3: tres maneras de nombrar una escuela que enseña de espaldas al lugar. El libro no culpa a los maestros, sino a una estructura heredada, y tampoco propone renunciar a la ciencia. Deja además una salida: «ninguna Totalidad es perfecta». Por esa grieta entra la exterioridad, es decir, la pregunta, el saber y el problema que el programa no había previsto.',
  },
  {
    numero: 4,
    titulo: 'Tres heridas y tres caminos de respuesta',
    descripcion:
      'Síntesis de los capítulos 4 a 6, a partir de la tabla 6.1. Cada fila va de la herida a la posibilidad pedagógica. Las respuestas dejan huellas que se pueden observar (una explicación con fuentes, un mapa, voces representadas sin humillar), pero el libro advierte que «no diagnostican al estudiante ni prueban una reparación afectiva».',
  },
  {
    numero: 5,
    titulo: 'Lo que no se nombra se vuelve paisaje',
    descripcion:
      'Pintura del Parque La Isleta, en Cartago: un sendero, el puente peatonal de escalones y varios árboles de troncos encalados bajo una luz dorada. Es una interpretación pictórica de una fotografía de 2015, elaborada con inteligencia artificial, y no documenta el estado actual del parque. El capítulo 5 la usa para distinguir entre atravesar un espacio y reconocer un lugar.',
  },
  {
    numero: 6,
    titulo: 'Nombrar 1492 ya es tomar partido',
    descripcion:
      'Capítulos 7 a 9: descentrar el relato escolar sin invertir el desprecio ni negar los aportes europeos. Dos Ventanas al Aula lo muestran en Tecnología: en noveno se discutía el nombre del 12 de octubre y en octavo se preguntaba «¿de quién es el acueducto?», que lleva al sistema hidráulico zenú del San Jorge y el Sinú, anterior a la llegada de las carabelas.',
  },
  {
    numero: 7,
    titulo: 'Cartago también tiene una historia por investigar',
    descripcion:
      'Pintura del patio de la Casa del Virrey, en Cartago, con sus columnas blancas, sus balcones de madera y su techo de teja. Es una interpretación pictórica de una fotografía de 2016, elaborada con inteligencia artificial, y no documenta el estado actual del lugar. Sirve para abrir preguntas sobre la historia de la ciudad que necesitan documentos y testimonios contrastados.',
  },
  {
    numero: 8,
    titulo: 'La clase empieza en la palabra del Otro',
    descripcion:
      'Capítulos 11 y 12. El ritmo de cuatro pasos es elaboración del MILC, inspirada en el momento analéctico de Dussel; no es un procedimiento formulado por el filósofo. La palabra que abre la clase puede venir del estudiante, del territorio o de un sabedor. El maestro conserva su autoridad y enseña los contenidos: «el temario no se elimina, se reordena».',
  },
  {
    numero: 9,
    titulo: 'La querencia se cultiva, no se decreta',
    descripcion:
      'Cuatro condiciones educativas alrededor de una relación informada y libre con el lugar (figura 13.1). Ninguna garantiza el cariño: «Las capacidades se enseñan y se evalúan; el afecto se conversa libremente.» En la Ventana «Amar desde lejos», Luisa vivió casi diez meses de intercambio en Brasil y su amor por sus raíces se hizo más hondo. El libro aclara que es una manera de vivir la querencia, no la única.',
  },
  {
    numero: 10,
    titulo: 'Dialogar de igual a igual no es creerlo todo',
    descripcion:
      'Capítulos 14 y 16: la ecología de saberes de Santos llevada al aula, sin rechazar la ciencia ni idealizar lo ancestral. En ConectaTE, las 180 guías de Tecnología abren con un saber ancestral, siguen con el contemporáneo y cierran con una pregunta puente. Al 9 de septiembre de 2026, 66 anclaban ese inicio en una práctica documentada; las demás seguían en revisión.',
  },
  {
    numero: 11,
    titulo: 'Cuatro herramientas para un aula situada',
    descripcion:
      'Capítulos 15 a 18. El manual admite un mínimo viable: empezar dentro del aula, con un mapa dibujado de memoria o una pregunta sobre el nombre de una calle. Las salidas, entrevistas y publicaciones piden preparación y autorizaciones. Para durar, el programa necesita formación docente, tiempo, respaldo directivo y una comunidad dispuesta a participar.',
  },
  {
    numero: 12,
    titulo: 'Los cinco momentos del MILC, arraigados en el lugar',
    descripcion:
      'Capítulo 17: el ciclo de investigación del MILC plantado en el territorio. Los momentos pueden retomarse, y el portafolio guarda preguntas, decisiones y errores. Se evalúan siete criterios (pregunta, rigor, obra, revisión, devolución, proceso y autoría), con una regla: «no se inventa un impacto para completar la rúbrica».',
  },
  {
    numero: 13,
    titulo: 'Investigar desde Cartago ya ocurre',
    descripcion:
      'Cuatro de las 36 Ventanas al Aula: la búsqueda de asteroides con la IASC, Estudiando las inundaciones (CIR Sormatronik), el traductor de lengua embera de dos estudiantes de séptimo y HandSpeak, que en 2026 lleva María (noveno) y reconoce el alfabeto manual y seis señas de cortesía. El libro aclara que estos relatos «Ilustran prácticas situadas; no constituyen por sí solos una evaluación de eficacia.»',
  },
  {
    numero: 14,
    titulo: 'Una red de escuelas se federa, no se replica',
    descripcion:
      'Capítulos 19 y 20: aprender entre territorios sin volverse copia. La red se mide por lo que cambia en cada lugar, no por el número de nodos. Hay antecedentes reales, como el encuentro de siete semilleros STEAM en 2024, y una cautela expresa: «Este libro no documenta todavía un nodo abierto con el ciclo completo; documenta gestos que lo anuncian.»',
  },
  {
    numero: 15,
    titulo: 'Alas y raíces, las dos a la vez',
    descripcion:
      'Cierre del Tomo II. Conocer lo cercano y abrir horizontes pueden acompañarse: unas personas regresarán, otras harán su hogar en otra parte y otras sostendrán vínculos desde lejos. La educación ofrece recursos para esas decisiones, sin elegir por quien aprende. El propósito queda dicho en la conclusión: «que ningún niño tenga que despreciar su origen para ser reconocido».',
  },
];
