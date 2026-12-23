/**
 * Metadata de la presentación "Educación en la Era Onlife" (Tomo 0 de la Colección MILC),
 * de elaboración propia y compuesta desde la versión 4.0 del libro.
 * Las citas son literales del libro; el generador vive en CEREBRO
 * (taller/presentaciones-milc-2026-12-23/).
 *
 * Las diapositivas viven en `public/presentaciones/milc-onlife/slide-NN.webp`
 * (13 imágenes, 1920×1080), junto al PDF descargable.
 *
 * Cada entrada describe la diapositiva para:
 *  - Alt text accesible (lectores de pantalla)
 *  - Tooltip y caption visibles
 *  - Schema.org PresentationDigitalDocument
 */
export interface SlideMilc {
  /** Número de slide, 1-indexed */
  numero: number;
  /** Título corto que aparece como caption */
  titulo: string;
  /** Descripción para alt text y tooltip (1-2 líneas) */
  descripcion: string;
}

export const presentacionMilc = {
  titulo: 'Educación en la Era Onlife',
  subtitulo:
    'MILC, Modelo de Investigación Liberadora y Científica · Presentación del Tomo 0, obra matriz de la Colección MILC, versión 4.0',
  autor: 'PhD. Alvaro Cardenas Orozco',
  institucion: 'I.E. Sor María Juliana · Cartago, Valle del Cauca',
  fecha: '2026',
  totalSlides: 13,
  archivoPdf: 'educacion-en-la-era-onlife.pdf',
  duracionEstimada: '15-20 minutos',
  licencia: 'CC BY-NC-SA 4.0',
} as const;

export const slidesMilc: readonly SlideMilc[] = [
  {
    numero: 1,
    titulo: 'Educación en la Era Onlife',
    descripcion:
      'Portada del Tomo 0 de la Colección MILC, Educación en la Era Onlife, en su versión 4.0 (noviembre de 2026), primera edición con ISBN. Es la obra matriz: traza el mapa del modelo que los tomos I a V profundizan. Su autor es el Dr. Alvaro Cardenas Orozco, de la I.E. Sor María Juliana, y circula en acceso abierto con licencia CC BY-NC-SA 4.0.',
  },
  {
    numero: 2,
    titulo: 'La primera disputa ocurre en la mirada',
    descripcion:
      'Capítulo 1, El Mercado de la Mirada. La pintura muestra una plaza donde figuras de espaldas caminan entre pantallas suspendidas y, bajo un árbol, dos se sientan y una lee. El libro no culpa al estudiante ni a la tecnología: «La pregunta no es si los estudiantes están conectados, sino con qué grado de conciencia habitan esa conexión.»',
  },
  {
    numero: 3,
    titulo: 'Una pedagogía para investigar desde la escuela',
    descripcion:
      'MILC significa Modelo de Investigación Liberadora y Científica. La Introducción explica por qué las dos palabras se necesitan, y la Presentación resume su propósito: que la escuela forme autores de mundo y no consumidores de mundo. El libro reúne dos matrices, una académica y otra experiencial, y aclara que su combinación «no demuestra por sí sola superioridad sobre otras propuestas».',
  },
  {
    numero: 4,
    titulo: 'Una arquitectura, no una secuencia mecánica',
    descripcion:
      'Las dimensiones del modelo, según el mapa general del libro. El territorio abre la pregunta; alrededor se articulan el sujeto que se forma, el espacio, el método y las herramientas. El semillero y la cultura institucional sostienen todo en el tiempo. Como resume el libro, «Su centro no es la herramienta tecnológica, sino el sujeto que aprende a mirar, preguntar, crear y cuidar.»',
  },
  {
    numero: 5,
    titulo: 'Seis raíces para una pregunta práctica',
    descripcion:
      'Capítulo 2, Genealogía del Futuro. Freire, Floridi y Dussel aportan el diálogo, la comprensión de la infoesfera y la escucha del Otro. El estoicismo crítico aporta la disciplina de la atención; las epistemologías del Sur, la dignidad de los saberes situados; y la ética de la información situada, el cuidado de los datos. El libro advierte que «esta genealogía no es un altar de autores».',
  },
  {
    numero: 6,
    titulo: 'Cuatro señales del Inforg Resiliente',
    descripcion:
      'Capítulo 3. Un inforg es un organismo que vive en ambientes informacionales; es resiliente cuando los habita sin entregarles su juicio. La tabla resume el Diagrama 3: cada señal lleva una pregunta y, tras la flecha, indicios que el docente puede observar. No son casillas de cumplimiento, y se sostienen juntas: «ninguna sustituye a otra».',
  },
  {
    numero: 7,
    titulo: 'El aula educa antes de la primera palabra',
    descripcion:
      'Capítulo 4, La Arquitectura del Encuentro. La pintura muestra un grupo sentado en círculo en una plaza de piedra, entre arcos y árboles. El libro une taller y plaza porque «la ciencia sin deliberación puede volverse técnica ciega; la deliberación sin evidencia puede quedarse en opinión impotente». Y no idealiza la escasez: un aula pobre no es automáticamente liberadora.',
  },
  {
    numero: 8,
    titulo: 'Cinco momentos, un ciclo abierto',
    descripcion:
      'Capítulo 5, El Ciclo de la Investigación Liberadora. Los cinco momentos forman una espiral: se puede regresar a cualquiera cuando la evidencia lo exige. La evaluación acompaña todo el proceso, convive con la nota y tiene un momento explícito de balance. Devolver no es lo mismo que presentar, porque el destinatario puede objetar: «El ciclo no busca llegar a una respuesta final, sino producir mejores preguntas.»',
  },
  {
    numero: 9,
    titulo: 'Preguntas que nacieron cerca',
    descripcion:
      'Tres proyectos de los semilleros de la I.E. Sor María Juliana (capítulos 2, 4 y 5). El libro fija sus límites: HopeLine no es herramienta clínica ni sistema de diagnóstico, y su permanencia no equivale a una validación de eficacia; HandSpeak no autoriza a afirmar accesibilidad universal. Un expediente «no convierte la descripción de un proyecto en prueba de eficacia; ayuda a contarlo con exactitud».',
  },
  {
    numero: 10,
    titulo: 'Tres hábitos para usar IA con criterio',
    descripcion:
      'Capítulo 6, Las herramientas del oficio. Declaración, verificación y autoría acompañan toda herramienta digital, y en particular la IA. El capítulo reúne además cartografía social, portafolio, entrevista ética, plataforma y mantenimiento. El criterio es común: «Una herramienta MILC no se evalúa por su novedad, sino por los hábitos pedagógicos que invita a cultivar.»',
  },
  {
    numero: 11,
    titulo: 'Del aula a la red, sin franquicias',
    descripcion:
      'Capítulos 8 y 11. Cuatro niveles muestran cómo crece el modelo, del aula hacia la red. Lo que viaja bien de un contexto a otro es la pregunta de fondo, no la respuesta. Por eso el libro prefiere federar a replicar: «Federar no es uniformar. Es poner en relación experiencias que conservan su identidad, pero aceptan aprender juntas.»',
  },
  {
    numero: 12,
    titulo: 'Una ruta para su institución',
    descripcion:
      'La ruta tiene tres movimientos (incubar, institucionalizar y federar) que pueden ocurrir a la vez en líneas distintas. La última fila reúne cuidados de los capítulos 6 y 10, transversales a la ruta. Para empezar, el Cuaderno de trabajo MILC ofrece la guía metodológica y el plan de ocho encuentros (hoja F02). Cada escuela elige su puerta de entrada: agua, memoria del barrio, lectura, robótica o cielo.',
  },
  {
    numero: 13,
    titulo: 'Ahora le toca a una clase real',
    descripcion:
      'Cierre del Tomo 0. El epílogo invita a llevar el modelo a una situación concreta y a devolver lo aprendido, incluidos los errores. El libro declara también su límite principal: sistematiza una experiencia y formula un modelo, pero «no constituye por sí solo una evaluación causal de impacto». Su invitación final es sencilla: «Mira primero. Pregunta mejor. Escucha más de lo que explicas.»',
  },
];
