/**
 * Metadata de la presentación "El Mercado de la Atención" (Tomo I de la Colección MILC),
 * de elaboración propia y compuesta desde la versión 2.1 del libro.
 * Las citas son literales del libro; el generador vive en CEREBRO
 * (taller/presentaciones-milc-2026-12-23/).
 *
 * Las diapositivas viven en `public/presentaciones/mercado-atencion/slide-NN.webp`
 * (12 imágenes, 1920×1080), junto al PDF descargable.
 *
 * Cada entrada describe la diapositiva para:
 *  - Alt text accesible (lectores de pantalla)
 *  - Tooltip y caption visibles
 *  - Schema.org PresentationDigitalDocument
 */
import type { SlideMilc } from './presentacionMilc';

export const presentacionMercado = {
  titulo: 'El Mercado de la Atención',
  subtitulo:
    'Cómo se disputa la atención de los jóvenes y cómo educar el criterio en la era onlife · Presentación del Tomo I de la Colección MILC, versión 2.1',
  autor: 'PhD. Alvaro Cardenas Orozco',
  institucion: 'I.E. Sor María Juliana · Cartago, Valle del Cauca',
  fecha: '2026',
  totalSlides: 12,
  archivoPdf: 'el-mercado-de-la-atencion.pdf',
  duracionEstimada: '12-15 minutos',
  licencia: 'CC BY-SA 4.0',
} as const;

export const slidesMercado: readonly SlideMilc[] = [
  {
    numero: 1,
    titulo: 'El Mercado de la Atención',
    descripcion:
      'Portada del Tomo I de la Colección MILC, El Mercado de la Atención, en su versión 2.1, edición revisada de octubre de 2026. Desarrolla la dimensión del yo y pregunta: ¿quién aprende? Su autor es el Dr. Alvaro Cardenas Orozco, de la I.E. Sor María Juliana (Cartago, Valle del Cauca), y la obra circula en acceso abierto con licencia CC BY-SA 4.0.',
  },
  {
    numero: 2,
    titulo: 'Donde todo abunda, la mirada escasea',
    descripcion:
      'La frase de Herbert Simon abre el recorrido, junto a la idea de William James de que atender es elegir. El capítulo 1 explica por qué la atención se volvió valiosa y advierte que esa economía «no agota los motivos por los que una persona usa una pantalla». El recurso finito es una metáfora útil, no una cantidad fija que se mida igual en todas las tareas.',
  },
  {
    numero: 3,
    titulo: 'Lo gratis también tiene quien lo pague',
    descripcion:
      'La plataforma en el centro y, alrededor, quienes intervienen en un servicio financiado con publicidad (capítulo 1, figura 2). El esquema es simplificado, porque no todos los servicios dependen de la publicidad. El libro habla de incentivos, no de conspiraciones: «Describir un modelo de negocio y sus incentivos no equivale a afirmar que exista un plan perverso contra cada joven, ni que toda interacción digital sea dañina.»',
  },
  {
    numero: 4,
    titulo: 'El diseño invita a volver, pero no es destino',
    descripcion:
      'Ciclo del hábito descrito por Eyal (2014) y, en cada paso, una posible intervención (capítulo 2, figura 4). El libro precisa su alcance: «no predice por sí solo la respuesta de cada usuario ni establece un diagnóstico de adicción». También pide evitar la imagen de una notificación que inyecta dopamina, y recuerda que la responsabilidad no puede recaer solo en el estudiante.',
  },
  {
    numero: 5,
    titulo: 'Ni pánico ni negación: decir qué sabemos',
    descripcion:
      'Dos columnas separan los resultados que las fuentes sostienen de las preguntas abiertas (capítulo 3). El supuesto dato de los ocho segundos, menos que un pez dorado, no proviene de ningún estudio verificable. Y sobre la frase de que las pantallas destruyen la atención de una generación, el libro responde que «dice más de lo que la ciencia respalda». Reconocer lo que no se sabe también enseña pensamiento científico.',
  },
  {
    numero: 6,
    titulo: 'Cada hallazgo tiene un límite que conviene respetar',
    descripcion:
      'Cada fila va de lo que se examina a lo que no se deduce (capítulos 3 a 6, tabla 3). La cita se refiere al malestar adolescente. Según National Academies (2024), la evidencia no permite concluir que las redes causen cambios de salud a escala poblacional, lo que no niega riesgos en personas concretas. La escuela no diagnostica; su papel cabe en tres verbos: «notar, acompañar y conectar».',
  },
  {
    numero: 7,
    titulo: 'El espejo dejó de apagarse',
    descripcion:
      'Pintura del capítulo 5: una joven de espaldas ante paneles con siluetas y un reflejo. Buscar reconocimiento es una tarea propia de la adolescencia, y en línea también hay apoyo y comunidad. No está demostrado que las redes causen un daño identitario duradero. La tarea de la escuela es ofrecer más espejos, porque «la dignidad del estudiante no depende de producir una obra visible».',
  },
  {
    numero: 8,
    titulo: 'Soberanía atencional: volver a lo elegido',
    descripcion:
      'Pintura de la Parte III: un docente y cuatro jóvenes trabajan en una mesa, junto a un telescopio. La soberanía atencional es una competencia que se enseña (capítulo 7). No es desintoxicación digital, ni productividad, ni simple fuerza de voluntad, y requiere apoyos y un entorno que ayude. La alfabetización mediática muestra resultados positivos en conjunto, pero sobre cambios duraderos de la conducta «la evidencia es más limitada».',
  },
  {
    numero: 9,
    titulo: 'De consumidor a autor: el camino de una obra',
    descripcion:
      'Los cinco momentos del ciclo MILC, que la obra matriz desarrolla, acompañan el paso de consumidor a autor (capítulo 8, figura 11). Las preguntas que llegan en la devolución abren otra escucha. Ser autor no exige publicar ni abandonar la lectura o la contemplación, y el libro aclara que «publicar no protege automáticamente de la comparación ni de la búsqueda de reacciones».',
  },
  {
    numero: 10,
    titulo: 'Estudiantes que firman, explican y acompañan',
    descripcion:
      'Cuatro trayectorias tomadas de la revista escolar CosmoTEC (volúmenes 1 y 2) y del libro ¿Qué vemos en el cielo?, publicados en acceso abierto. Las de David y Kevin y la de León son las Ventanas al Aula del capítulo. El deseo de David de acompañar a otros es una aspiración, no una mentoría ya realizada. El valor de un estudiante no depende de que publique.',
  },
  {
    numero: 11,
    titulo: 'Cada práctica promete solo lo que puede mostrar',
    descripcion:
      'Cada fila va del resultado examinado a su límite (capítulo 12, tabla 8). El manual añade estrategias de aula y tres niveles de apoyo (cimientos, consolidación y autonomía) que no corresponden a cursos ni edades. También descarta neuromitos, como los estilos de aprendizaje o el 10 % del cerebro. Su criterio es que «el valor de cada propuesta se observa en lo que el grupo comprende y produce».',
  },
  {
    numero: 12,
    titulo: 'Recuperar la mirada es tarea de todos',
    descripcion:
      'Cierre del Tomo I. Cuidar la atención es un asunto público: pide acuerdos sobre los dispositivos, protección de los datos y condiciones compartidas (capítulos 7 y 10). No se trata de volver a un pasado sin pantallas, sino de «aprender a dirigir la atención hacia lo que de verdad importa». El libro deja abierta la pregunta del prólogo: «¿hacia dónde quieres mirar?»',
  },
];
