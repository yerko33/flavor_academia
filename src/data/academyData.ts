export type ScheduleFilter = 'Todos' | 'Salsa' | 'Bachata' | 'Desde Cero';

export interface HeroStat {
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
  accent?: boolean;
}

export interface WhyFlavorItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface DanceLevel {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  highlights: string[];
  bookingOption: string;
  image: string;
  imageAlt: string;
  iconName: 'sparkles' | 'flame' | 'trophy';
}

export interface ClassSchedule {
  id: string;
  number: string;
  day: string;
  time: string;
  style: 'Salsa' | 'Bachata';
  level: 'Desde Cero' | 'Principiante' | 'Intermedio' | 'Compañía';
  instructor: string;
  focus: string;
  image: string;
  filterTags: ScheduleFilter[];
  bookingOption: string;
}

export interface AcademyEvent {
  id: string;
  category: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  image: string;
  imageAlt: string;
  bookingOption: string;
}

export interface GalleryFrame {
  id: string;
  caption: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface TestimonialTab {
  id: string;
  name: string;
  role: string;
  quote: string;
  score: string;
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_PHONE = '56987654321';
export const INSTAGRAM_HANDLE = '@flavor.valdivia';
export const INSTAGRAM_URL = 'https://www.instagram.com/flavor.valdivia/';

export const IMAGES = {
  hero: '/src/assets/images/hero_latin_dance_1796141522834.jpg',
  social: '/src/assets/images/event_social_flavor_1796141524654.jpg',
  company: '/src/assets/images/event_company_show_1796141523050.jpg',
  themed: '/src/assets/images/event_themed_night_1796141524243.jpg',
  bachata: '/src/assets/images/gallery_bachata_connection_1796150784896.jpg',
  salsaClass: '/src/assets/images/gallery_salsa_class_1796150787694.jpg',
};

export const HERO_STATS: HeroStat[] = [
  { value: '450+', numericTarget: 450, suffix: '+', label: 'Alumnos en Valdivia', accent: false },
  { value: '4', numericTarget: 4, suffix: '', label: 'Días de clase por semana', accent: true },
  { value: '100%', numericTarget: 100, suffix: '%', label: 'Sin pareja ni experiencia', accent: false },
  { value: '12+', numericTarget: 12, suffix: '+', label: 'Sociales y shows al año', accent: true },
];

export const MARQUEE_ITEMS: string[] = [
  'Salsa',
  'Bachata',
  'Desde Cero',
  'Intermedio',
  'Compañía Valdivia Latin',
  'Social Flavor',
  'Talleres y Estrenos',
];

export const WHY_FLAVOR_ROWS: WhyFlavorItem[] = [
  {
    id: 'sin-pareja',
    number: '01',
    title: 'Sin pareja ni experiencia',
    description: 'La mayoría llega solo o sola. Rotamos de manera amigable para que aprendas y hagas amigos.',
    image: IMAGES.salsaClass,
    imageAlt: 'Alumnos sonriendo en clase de Salsa en Flavor Valdivia',
  },
  {
    id: 'desde-cero',
    number: '02',
    title: 'Metodología desde cero',
    description: 'Partimos contando el tiempo y construyendo tu paso base con calma, técnica clara y buena onda.',
    image: IMAGES.bachata,
    imageAlt: 'Pareja practicando pasos básicos de Bachata en estudio oscuro',
  },
  {
    id: 'pista-social',
    number: '03',
    title: 'Sociales abiertos en Valdivia',
    description: 'Todo lo que ensayas entre semana se disfruta en nuestros sociales abiertos a toda la comunidad.',
    image: IMAGES.social,
    imageAlt: 'Noche de Social Flavor en Valdivia',
  },
  {
    id: 'compania',
    number: '04',
    title: 'Compañía Valdivia Latin',
    description: 'Si quieres dar el salto al escenario, entrena coreografías para estrenos, eventos y competencias.',
    image: IMAGES.company,
    imageAlt: 'Presentación coreográfica de la compañía Flavor Valdivia',
  },
];

export const DANCE_LEVELS: DanceLevel[] = [
  {
    id: 'desde-cero',
    index: '01',
    title: 'Desde Cero / Principiantes',
    subtitle: 'Tu primer paso en la pista',
    description:
      'Ideal si nunca has bailado. Pasos básicos, ritmo y confianza para soltarte desde la primera clase.',
    meta: 'Lun a Jue · 19:00 hrs',
    highlights: ['Sin pareja ni experiencia previa', 'Rotación amigable en clase', 'Ritmo y bases sólidas'],
    bookingOption: 'Desde Cero — Salsa o Bachata',
    image: IMAGES.salsaClass,
    imageAlt: 'Clase de Salsa y Bachata Desde Cero en Flavor Valdivia',
    iconName: 'sparkles',
  },
  {
    id: 'intermedio',
    index: '02',
    title: 'Intermedio',
    subtitle: 'Fluidez, giros y conexión',
    description:
      'Perfecciona tu técnica, giros, musicalidad y conexión en pareja para disfrutar cualquier social.',
    meta: 'Lun a Mié · 20:15 hrs',
    highlights: ['Combinaciones para pista social', 'Técnica de marca y respuesta', 'Musicalidad y estilo'],
    bookingOption: 'Nivel Intermedio — Salsa o Bachata',
    image: IMAGES.bachata,
    imageAlt: 'Pareja practicando técnica y conexión en nivel intermedio',
    iconName: 'flame',
  },
  {
    id: 'compania',
    index: '03',
    title: 'Compañía & Shows',
    subtitle: 'Elenco Valdivia Latin',
    description:
      'Entrenamiento coreográfico para presentaciones, estrenos de temporada y competencias (Valdivia Latin).',
    meta: 'Jueves · 20:15 hrs',
    highlights: ['Montaje coreográfico y limpieza', 'Presencia escénica y resistencia', 'Presentaciones en vivo'],
    bookingOption: 'Audición / Ensayos Compañía Valdivia Latin',
    image: IMAGES.company,
    imageAlt: 'Elenco coreográfico Valdivia Latin bailando sobre escenario',
    iconName: 'trophy',
  },
];

export const CLASS_SCHEDULES: ClassSchedule[] = [
  {
    id: 'lun-bachata-cero',
    number: '01',
    day: 'Lunes',
    time: '19:00 – 20:00 hrs',
    style: 'Bachata',
    level: 'Desde Cero',
    instructor: 'Profe Camila & Diego',
    focus: 'Básicos, marcación suave y ritmo',
    image: IMAGES.bachata,
    filterTags: ['Todos', 'Bachata', 'Desde Cero'],
    bookingOption: 'Lunes 19:00 hrs · Bachata Desde Cero',
  },
  {
    id: 'lun-salsa-intermedio',
    number: '02',
    day: 'Lunes',
    time: '20:15 – 21:30 hrs',
    style: 'Salsa',
    level: 'Intermedio',
    instructor: 'Profe Matías',
    focus: 'Giros dobles, shines y figuras sociales',
    image: IMAGES.hero,
    filterTags: ['Todos', 'Salsa'],
    bookingOption: 'Lunes 20:15 hrs · Salsa Intermedio',
  },
  {
    id: 'mar-salsa-cero',
    number: '03',
    day: 'Martes',
    time: '19:00 – 20:00 hrs',
    style: 'Salsa',
    level: 'Desde Cero',
    instructor: 'Profe Valentina',
    focus: 'Tiempo musical, pasos base y vueltas simples',
    image: IMAGES.salsaClass,
    filterTags: ['Todos', 'Salsa', 'Desde Cero'],
    bookingOption: 'Martes 19:00 hrs · Salsa Desde Cero',
  },
  {
    id: 'mar-bachata-intermedio',
    number: '04',
    day: 'Martes',
    time: '20:15 – 21:30 hrs',
    style: 'Bachata',
    level: 'Intermedio',
    instructor: 'Profe Diego & Camila',
    focus: 'Ondas, musicalidad y conexión en pareja',
    image: IMAGES.bachata,
    filterTags: ['Todos', 'Bachata'],
    bookingOption: 'Martes 20:15 hrs · Bachata Intermedio',
  },
  {
    id: 'mie-bachata-cero',
    number: '05',
    day: 'Miércoles',
    time: '19:00 – 20:00 hrs',
    style: 'Bachata',
    level: 'Desde Cero',
    instructor: 'Profe Camila',
    focus: 'Coordinación, desplazamiento y figuras iniciales',
    image: IMAGES.social,
    filterTags: ['Todos', 'Bachata', 'Desde Cero'],
    bookingOption: 'Miércoles 19:00 hrs · Bachata Desde Cero',
  },
  {
    id: 'mie-salsa-principiante',
    number: '06',
    day: 'Miércoles',
    time: '20:15 – 21:30 hrs',
    style: 'Salsa',
    level: 'Principiante',
    instructor: 'Profe Matías & Valentina',
    focus: 'Transiciones en pareja y soltura en pista',
    image: IMAGES.salsaClass,
    filterTags: ['Todos', 'Salsa'],
    bookingOption: 'Miércoles 20:15 hrs · Salsa Principiante',
  },
  {
    id: 'jue-salsa-cero',
    number: '07',
    day: 'Jueves',
    time: '19:00 – 20:00 hrs',
    style: 'Salsa',
    level: 'Desde Cero',
    instructor: 'Profe Valentina',
    focus: 'Ritmo latino, cadencia y primeros enlaces',
    image: IMAGES.themed,
    filterTags: ['Todos', 'Salsa', 'Desde Cero'],
    bookingOption: 'Jueves 19:00 hrs · Salsa Desde Cero',
  },
  {
    id: 'jue-compania-ensayo',
    number: '08',
    day: 'Jueves',
    time: '20:15 – 21:30 hrs',
    style: 'Bachata',
    level: 'Compañía',
    instructor: 'Dirección Valdivia Latin',
    focus: 'Entrenamiento coreográfico y preparación de shows',
    image: IMAGES.company,
    filterTags: ['Todos', 'Bachata'],
    bookingOption: 'Jueves 20:15 hrs · Compañía & Shows',
  },
];

export const ACADEMY_EVENTS: AcademyEvent[] = [
  {
    id: 'social-flavor',
    category: 'Fiesta Social',
    title: 'Social Flavor',
    description:
      'Noche de salsa y bachata abierta a todo público. Música en vivo, clase express inicial y la mejor energía latina de Valdivia.',
    date: 'Sábado 12 de Diciembre',
    time: '21:30 hrs',
    venue: 'Centro de Valdivia',
    image: IMAGES.social,
    imageAlt: 'Personas bailando Salsa y Bachata en Social Flavor en Valdivia',
    bookingOption: 'Entrada — Social Flavor (Sábado 12 de Diciembre)',
  },
  {
    id: 'talleres-estrenos',
    category: 'Muestra & Formación',
    title: 'Talleres Especiales & Estrenos',
    description:
      'Jornada intensiva de técnica y musicalidad junto a nuestros profes, cerrando con muestras de coreografías de la compañía.',
    date: 'Domingo 20 de Diciembre',
    time: '19:00 hrs',
    venue: 'Estudio Flavor, Valdivia',
    image: IMAGES.company,
    imageAlt: 'Muestra de coreografías de la compañía Flavor Valdivia',
    bookingOption: 'Entrada — Talleres Especiales & Estrenos (20 de Diciembre)',
  },
  {
    id: 'eventos-tematicos',
    category: 'Edición Especial',
    title: 'Eventos Temáticos',
    description:
      'Desde nuestro clásico Flavorween hasta fiestas de temporada con código de vestimenta, animaciones, ruedas y pista hasta tarde.',
    date: 'Sábado 26 de Diciembre',
    time: '22:00 hrs',
    venue: 'Salón Costanera, Valdivia',
    image: IMAGES.themed,
    imageAlt: 'Fiesta temática de Salsa y Bachata con luces magenta y naranja',
    bookingOption: 'Entrada — Evento Temático Flavor (26 de Diciembre)',
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'frame-1',
    caption: 'Clases Desde Cero',
    subtitle: 'Salsa & Bachata',
    image: IMAGES.salsaClass,
    alt: 'Clase de Salsa desde cero con espejos iluminados en Flavor Valdivia',
  },
  {
    id: 'frame-2',
    caption: 'Social Flavor',
    subtitle: 'Noche abierta en Valdivia',
    image: IMAGES.social,
    alt: 'Pista llena bailando en el Social Flavor Valdivia',
  },
  {
    id: 'frame-3',
    caption: 'Conexión Bachata',
    subtitle: 'Técnica y musicalidad',
    image: IMAGES.bachata,
    alt: 'Pareja bailando Bachata bajo luces cálidas y magenta',
  },
  {
    id: 'frame-4',
    caption: 'Compañía Valdivia Latin',
    subtitle: 'Estrenos en escenario',
    image: IMAGES.company,
    alt: 'Presentación escénica de la compañía Valdivia Latin',
  },
  {
    id: 'frame-5',
    caption: 'Eventos Temáticos',
    subtitle: 'Flavorween & Temporada',
    image: IMAGES.themed,
    alt: 'Evento temático nocturno de ritmos latinos',
  },
  {
    id: 'frame-6',
    caption: 'Ensayos de Estudio',
    subtitle: 'Lunes a Jueves',
    image: IMAGES.hero,
    alt: 'Pareja ensayando Salsa y Bachata en pista de madera',
  },
];

export const TESTIMONIAL_TABS: TestimonialTab[] = [
  {
    id: 'test-1',
    name: 'Javiera Muñoz',
    role: 'Alumna · Bachata Desde Cero',
    quote:
      'Llegué sin saber contar ni un tiempo y súper tímida porque venía sola. En dos semanas ya estaba bailando en el Social Flavor con un grupo increíble de amigos.',
    score: '4.9',
    image: IMAGES.salsaClass,
    imageAlt: 'Alumna practicando en clase de Salsa en Flavor Valdivia',
  },
  {
    id: 'test-2',
    name: 'Sebastián Paredes',
    role: 'Alumno · Salsa Intermedio',
    quote:
      'Lo mejor de Flavor es el ambiente en Valdivia: los profes explican con claridad, corrigen con buena onda y los ensayos se pasan volando después de la pega.',
    score: '5.0',
    image: IMAGES.bachata,
    imageAlt: 'Pareja bailando Bachata en estudio Flavor Valdivia',
  },
  {
    id: 'test-3',
    name: 'Constanza & Matías',
    role: 'Elenco · Compañía Valdivia Latin',
    quote:
      'Entrenar con la compañía nos llevó a estrenar nuestra primera coreografía en escenario. Se siente la disciplina y el cariño de una familia latina.',
    score: '5.0',
    image: IMAGES.company,
    imageAlt: 'Presentación de la Compañía Valdivia Latin en vivo',
  },
  {
    id: 'test-4',
    name: 'Nicolás Vera',
    role: 'Asistente · Sociales y Temáticos',
    quote:
      'Los sociales y el Flavorween son panorama fijo en Valdivia. Siempre hay buena música, clase inicial para calentar motores y cero mala onda en la pista.',
    score: '4.9',
    image: IMAGES.social,
    imageAlt: 'Comunidad disfrutando en Social Flavor Valdivia',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pareja',
    question: '¿Necesito ir con pareja?',
    answer:
      'No, la mayoría llega solo o sola y vamos rotando en clase. Así todos practican, aprenden a marcar o seguir mejor y hacen nuevos amigos desde el primer día.',
  },
  {
    id: 'nunca-baile',
    question: '¿Qué pasa si nunca he bailado?',
    answer:
      'Nuestros cursos desde cero están pensados exactamente para ti. Partimos enseñando el ritmo, los pasos básicos y la coordinación sin presiones, en un ambiente cercano.',
  },
  {
    id: 'ropa-calzado',
    question: '¿Qué ropa y calzado debo llevar?',
    answer:
      'Ropa cómoda que te permita moverte libremente y zapatillas o zapatos que no se peguen demasiado al piso para poder girar cómodo/a. Trae tu botella de agua.',
  },
  {
    id: 'valores-mensualidades',
    question: '¿Cómo funcionan los valores y mensualidades?',
    answer:
      'Tenemos planes flexibles por 1, 2 o más cursos a la semana (Salsa, Bachata o combinados), además de la opción de agendar tu clase de prueba para conocernos antes de tomar el mes.',
  },
];

export const BOOKING_OPTIONS: string[] = [
  'Desde Cero — Salsa o Bachata',
  'Nivel Intermedio — Salsa o Bachata',
  'Audición / Ensayos Compañía Valdivia Latin',
  ...CLASS_SCHEDULES.map((item) => item.bookingOption),
  ...ACADEMY_EVENTS.map((event) => event.bookingOption),
];
