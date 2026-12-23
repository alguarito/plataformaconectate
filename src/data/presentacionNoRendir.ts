/**
 * Metadata de la presentación "No Rendir la Mirada" (Tomo IV de la Colección MILC),
 * de elaboración propia y compuesta desde la versión 2.0 del libro.
 * Las citas son literales del libro; el generador vive en CEREBRO
 * (taller/presentaciones-milc-2026-12-23/).
 *
 * Las diapositivas viven en `public/presentaciones/no-rendir-la-mirada/slide-NN.webp`
 * (12 imágenes, 1920×1080), junto al PDF descargable.
 *
 * Cada entrada describe la diapositiva para:
 *  - Alt text accesible (lectores de pantalla)
 *  - Tooltip y caption visibles
 *  - Schema.org PresentationDigitalDocument
 */
import type { SlideMilc } from './presentacionMilc';

export const presentacionNoRendir = {
  titulo: 'No Rendir la Mirada',
  subtitulo:
    'Inteligencia artificial, datos y soberanía tecnológica: usar la herramienta con criterio, autoría y cuidado · Presentación del Tomo IV de la Colección MILC, versión 2.0',
  autor: 'PhD. Alvaro Cardenas Orozco',
  institucion: 'I.E. Sor María Juliana · Cartago, Valle del Cauca',
  fecha: '2026',
  totalSlides: 12,
  archivoPdf: 'no-rendir-la-mirada.pdf',
  duracionEstimada: '12-15 minutos',
  licencia: 'CC BY-SA 4.0',
} as const;

export const slidesNoRendir: readonly SlideMilc[] = [
  {
    numero: 1,
    titulo: 'No Rendir la Mirada',
    descripcion:
      'Portada del Tomo IV de la Colección MILC, No Rendir la Mirada, en su versión 2.0, edición revisada de octubre de 2026. Es el tomo de la herramienta y pregunta con qué se investiga. Su autor es el Dr. Alvaro Cardenas Orozco, de la I.E. Sor María Juliana (Cartago, Valle del Cauca), y la obra circula en acceso abierto con licencia CC BY-SA 4.0.',
  },
  {
    numero: 2,
    titulo: 'Que suene bien no significa que sea verdad',
    descripcion:
      'Capítulo 1, La herramienta que parece pensar. La respuesta fluida puede envolver un acierto o un error convincente. El libro no zanja la discusión filosófica sobre si estos sistemas piensan: «es una pregunta abierta; el deber de comprobar lo que se entrega no tiene que esperar a que alguien la resuelva». La exigencia para el aula es comprender y juzgar cada respuesta.',
  },
  {
    numero: 3,
    titulo: 'El dato es la huella que dejas',
    descripcion:
      'Pintura del libro: unas manos fotografían con un celular las cajas dispuestas sobre una mesa. El capítulo 2 distingue tres huellas, sin medir volúmenes ni proporciones. Ese poder también puede repartirse: en EcoTIC (2025), los estudiantes midieron con micro:bit temperatura, luz y sonido de su entorno, y el dato dejó de ser una cifra ajena.',
  },
  {
    numero: 4,
    titulo: 'Cuatro heridas del uso sin criterio',
    descripcion:
      'Los cuatro capítulos de la Parte II. En la extracción, la escuela tiene deberes: la Ley 1581 de 2012 protege de manera especial los datos de los menores. En la brecha, la encuesta del DANE (2025) registra conexión en el 72,5 % de los hogares de cabeceras municipales y en el 41,9 % de los centros poblados y el rural disperso; el dato mide conexión del hogar, no acompañamiento.',
  },
  {
    numero: 5,
    titulo: 'Andamio o muleta: importa el modo de uso',
    descripcion:
      'Los resultados son de Bastani et al. (2025), un ensayo con cerca de mil estudiantes de secundaria de Turquía: un solo experimento en un contexto particular. Hay también evidencia favorable (Kestin et al., 2025; Deng et al., 2025). El libro añade la rampa, el apoyo que retira una barrera de acceso: «Un apoyo al que un estudiante tiene derecho no se califica nunca como autoría rendida.»',
  },
  {
    numero: 6,
    titulo: 'La ficha de declaración cabe en tres preguntas',
    descripcion:
      'Capítulo 8. La ficha acompaña cada trabajo y se llena en un minuto. No es un detector ni un formulario de vigilancia, y declarar no vuelve permitido un uso que la consigna excluyó. El libro advierte que los detectores automáticos evaluados cometieron errores: «una puntuación automática no se convierte en acusación; se examina el proceso, se escucha al estudiante y se respetan las reglas institucionales».',
  },
  {
    numero: 7,
    titulo: 'Verificar se enseña como un oficio',
    descripcion:
      'Capítulo 9. Walters y Wilder (2023) hallaron fabricadas el 55 % de las citas de un modelo y el 18 % de las de su versión más avanzada; son cifras de 2023, no una constante de la tecnología. Cuando no se puede comprobar, se declara la incertidumbre. El hábito tiene límites: «La verificación reduce errores; no garantiza seguridad absoluta.»',
  },
  {
    numero: 8,
    titulo: 'La conversación de autoría cabe en tres preguntas',
    descripcion:
      'Pintura del libro: unas manos arman un control con una placa electrónica. La conversación dura tres o cuatro minutos, sin público ni nota inmediata, y puede responderse por escrito o con apoyos: un silencio no prueba culpa. En HandSpeak (2026), María, de noveno, lideró un prototipo que reconoce el alfabeto dactilológico de la LSC; no la traduce, y su validación con la comunidad sorda sigue pendiente.',
  },
  {
    numero: 9,
    titulo: 'La pregunta es quién manda cuando la uso',
    descripcion:
      'Pintura del libro: el territorio entra en la pantalla de un computador portátil. El capítulo 11 aclara que la soberanía no es un cuarto hábito, sino la postura que enmarca los otros tres: se forma y se conversa, pero no se califica. Las tres preguntas pueden entrar en cualquier clase. Quien aprovecha la herramienta sin ceder juicio, datos ni territorio es el Inforg Resiliente.',
  },
  {
    numero: 10,
    titulo: 'El criterio crece por grados',
    descripcion:
      'Progresión del capítulo 12. El libro la ofrece como «una hipótesis de trabajo fundamentada en los marcos citados y en la experiencia de aula, no una receta probada». Para empezar no se necesita una cuenta por estudiante: la máquina se proyecta desde la del docente, el curso discute la respuesta y el registro se lleva en papel, según las condiciones de edad del servicio.',
  },
  {
    numero: 11,
    titulo: 'Empezar con un grado, un hábito y una página',
    descripcion:
      'Cuatro instrumentos del manual, que se suman a la ficha de declaración. La rúbrica observa evidencias de una tarea: no produce automáticamente una nota ni acredita por sí sola una falta. El libro hace también la cuenta del tiempo y reconoce que «aplicado literalmente y a todo, este método no cabe en una jornada». Por eso propone empezar por lo mínimo y conversar por muestreo rotativo.',
  },
  {
    numero: 12,
    titulo: 'Mirar la máquina de frente',
    descripcion:
      'Cierre del Tomo IV. El libro termina con Emiliano, que se negó a que la máquina fuera una caja cerrada y se la explicó a sus compañeros. También dice lo que no alcanzó a probar: las Ventanas al Aula relatan prácticas reales, «pero sus interpretaciones pedagógicas no sustituyen una medición de resultados». La colección continúa en el Tomo V, El Lugar de Llegar a Ser.',
  },
];
