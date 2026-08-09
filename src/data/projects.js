// Proyectos reales del estudio. Fichas y fotos entregadas por el cliente (julio 2026),
// carpeta "CONTENIDO PAGINA WEB_SKALA STUDIO ARQUITECTURA / Skala Studio_Material web".
//
// Las imágenes viven en src/assets/projects/<slug>/ y se resuelven con import.meta.glob para que
// Vite las procese (hash + base path de producción). Están optimizadas a 1600 px de lado largo.
//
// `published: false` = la ficha llegó completa pero el cliente aún no envió las fotos.
// Para publicarlos: agregar las fotos a src/assets/projects/<slug>/, apuntar cover/gallery y
// cambiar la bandera a true.

const images = import.meta.glob('../assets/projects/**/*.jpg', { eager: true, import: 'default' })
const img = (path) => images[`../assets/projects/${path}`]

const all = [
  {
    slug: 'amia',
    name: 'AMIA',
    subtitle: { es: 'Centro Médico de Mujer a Mujer', en: 'Woman to Woman Medical Center' },
    category: 'health',
    year: 2025,
    location: 'Manizales',
    area: '',
    published: true,
    cover: img('amia/09.jpg'),
    gallery: [
      img('amia/09.jpg'),
      img('amia/02.jpg'),
      img('amia/03.jpg'),
      img('amia/04.jpg'),
      img('amia/05.jpg'),
      img('amia/06.jpg'),
      img('amia/07.jpg'),
      img('amia/08.jpg'),
      img('amia/10.jpg'),
      img('amia/11.jpg'),
      img('amia/01-recepcion.jpg'),
    ],
    desc: {
      es: 'Un centro médico donde la salud femenina se vive con elegancia. Muros curvos, mobiliario curvo, maderas en tonos sólidos, luz cálida e indirecta, detalles dorados y vegetación crean un ambiente acogedor y exclusivo.\n\nCada espacio fue diseñado para inspirar confianza y bienestar, combinando funcionalidad y estética de alto nivel. Un proyecto donde la arquitectura y el interiorismo se unen para ofrecer una experiencia de salud en un ambiente exclusivo y acogedor.',
      en: 'A medical center where women’s health is experienced with elegance. Curved walls, curved furniture, wood in solid tones, warm indirect light, golden details and greenery create a welcoming, exclusive atmosphere.\n\nEvery space was designed to inspire confidence and wellbeing, combining functionality with high-end aesthetics. A project where architecture and interior design come together to offer healthcare in an exclusive, welcoming environment.',
    },
  },
  {
    slug: 'cafe-las-hermosas',
    name: 'Café Las Hermosas',
    subtitle: { es: 'Universidad EAFIT', en: 'EAFIT University' },
    category: 'commercial',
    year: 2023,
    location: 'Medellín',
    area: '',
    published: true,
    cover: img('cafe-las-hermosas/01-exterior.jpg'),
    gallery: [
      img('cafe-las-hermosas/01-exterior.jpg'),
      img('cafe-las-hermosas/02.jpg'),
      img('cafe-las-hermosas/03.jpg'),
      img('cafe-las-hermosas/04.jpg'),
      img('cafe-las-hermosas/05.jpg'),
      img('cafe-las-hermosas/06.jpg'),
      img('cafe-las-hermosas/07.jpg'),
      img('cafe-las-hermosas/08.jpg'),
      img('cafe-las-hermosas/09.jpg'),
      img('cafe-las-hermosas/10.jpg'),
      img('cafe-las-hermosas/11.jpg'),
    ],
    desc: {
      es: 'Diseñamos un espacio pensado para convertirse en un punto de encuentro icónico dentro de la Universidad EAFIT. La madera plástica, seleccionada por su resistencia y estética, se combina con detalles en grifería dorada, mesones blancos y una cuidada integración de vegetación.\n\nEl resultado es un ambiente que fusiona modernidad, calidez y funcionalidad. Cada elemento fue concebido para ofrecer una experiencia visual y sensorial que invite a la permanencia y al disfrute.',
      en: 'We designed a space meant to become an iconic meeting point inside EAFIT University. Composite wood, chosen for its durability and looks, is combined with brass fixtures, white countertops and a careful integration of greenery.\n\nThe result is an atmosphere that blends modernity, warmth and function. Every element was conceived to offer a visual and sensory experience that invites people to stay and enjoy.',
    },
  },
  {
    slug: 'cafe-laureles',
    name: 'Café Laureles',
    subtitle: { es: '', en: '' },
    category: 'commercial',
    year: 2024,
    location: 'Medellín',
    area: '',
    published: true,
    cover: img('cafe-laureles/08.jpg'),
    gallery: [
      img('cafe-laureles/08.jpg'),
      img('cafe-laureles/02.jpg'),
      img('cafe-laureles/03.jpg'),
      img('cafe-laureles/05.jpg'),
    ],
    desc: {
      es: 'En este icónico café, donde el aroma y el sabor son protagonistas, transformamos su espacio para reflejar la calidez de sus productos.\n\nIncorporamos madera plástica de alta resistencia y un toque abundante de vegetación, creando un ambiente acogedor, fresco y memorable, donde cada visita se siente como volver a casa.',
      en: 'In this iconic café, where aroma and flavour take the lead, we transformed the space to reflect the warmth of its products.\n\nWe introduced high-durability composite wood and a generous touch of greenery, creating a welcoming, fresh and memorable setting where every visit feels like coming home.',
    },
  },
  {
    slug: 'consultorio-camila-galeano',
    name: 'Dra. Camila Galeano',
    subtitle: { es: 'Consultorio de medicina funcional', en: 'Functional medicine practice' },
    category: 'health',
    year: 2023,
    location: 'Manizales',
    area: '',
    published: true,
    cover: img('consultorio-camila-galeano/01-recepcion.jpg'),
    gallery: [
      img('consultorio-camila-galeano/01-recepcion.jpg'),
      img('consultorio-camila-galeano/02.jpg'),
      img('consultorio-camila-galeano/03.jpg'),
      img('consultorio-camila-galeano/04.jpg'),
    ],
    desc: {
      es: 'Un diseño pensado para maximizar cada metro cuadrado con estilo y funcionalidad. El mobiliario flotante en madera blanco Duragloss aporta amplitud y limpieza visual, mientras que en la recepción destaca un alistonado en madera cálida que da una bienvenida elegante.\n\nEl papel de colgadura enmarcado sobre un elemento flotante único se convierte en el protagonista visual. Tonos grises y blancos, madera y detalles dorados, junto a luz indirecta cálida, generan un ambiente íntimo y acogedor. Un espacio lleno de detalles que marcan la diferencia.',
      en: 'A design conceived to make the most of every square metre with style and function. Floating white Duragloss cabinetry brings openness and visual cleanliness, while the reception is anchored by warm timber slats that offer an elegant welcome.\n\nFramed wallpaper over a single floating element becomes the visual centrepiece. Greys and whites, wood and golden details, together with warm indirect light, create an intimate and welcoming atmosphere. A space full of details that make the difference.',
    },
  },
  {
    slug: 'haltia',
    name: 'Haltia',
    subtitle: { es: 'Proyecto inmobiliario', en: 'Residential development' },
    category: 'architecture',
    year: 2024,
    location: 'Manizales',
    area: '1.667 m² diseñados y licenciados',
    published: true,
    cover: img('haltia/01-fachada.jpg'),
    gallery: [
      img('haltia/01-fachada.jpg'),
      img('haltia/02.jpg'),
      img('haltia/03.jpg'),
      img('haltia/04.jpg'),
      img('haltia/05.jpg'),
    ],
    desc: {
      es: 'Un edificio de 6 niveles que redefine la experiencia de vivir. Cocinas en tonos cálidos y neutros, mesones en piedra sinterizada blanca con vetas doradas, baños con porcelanatos que reflejan sofisticación, balcones amplios, grandes ventanales en aluminio negro y una iluminación cálida que realza la armonía de los ambientes.\n\nHALTIA representa nuestra visión de la arquitectura como un proceso integral, donde el diseño y la ejecución avanzan de la mano. Participamos desde el licenciamiento urbanístico y arquitectónico hasta el diseño arquitectónico, el interiorismo, la especificación de acabados, el diseño de cocinas y la carpintería arquitectónica.\n\nEn alianza con la Constructora EG&D acompañamos de manera permanente la etapa constructiva para garantizar la fidelidad entre el concepto y la obra ejecutada. Actualmente HALTIA se encuentra construido.',
      en: 'A six-storey building that redefines the experience of living. Kitchens in warm neutral tones, countertops in white sintered stone with golden veining, bathrooms in sophisticated porcelain, generous balconies, large black aluminium windows and warm lighting that heightens the harmony of each room.\n\nHALTIA embodies our view of architecture as an integral process, where design and construction move together. We took part from urban and architectural licensing through to architectural design, interior design, finish specification, kitchen design and architectural joinery.\n\nIn partnership with Constructora EG&D we accompanied the construction stage throughout, ensuring the built work stayed faithful to the concept. HALTIA is now complete.',
    },
  },
  {
    slug: 'casa-natura',
    name: 'Casa Natura',
    subtitle: { es: '', en: '' },
    category: 'residential',
    year: 2025,
    location: 'La Florida, Villamaría',
    area: '',
    published: true,
    cover: img('casa-natura/01-sala.jpg'),
    gallery: [
      img('casa-natura/01-sala.jpg'),
      img('casa-natura/02.jpg'),
      img('casa-natura/03.jpg'),
      img('casa-natura/04.jpg'),
    ],
    desc: {
      es: 'Transformamos la sala-comedor, el estudio y la habitación principal en espacios que combinan funcionalidad y elegancia.\n\nCreamos una paleta de tonos cálidos y neutros, integrando mobiliario a medida, iluminación estratégica y detalles que aportan confort y personalidad. Cada ambiente fue pensado para brindar armonía y estilo, logrando un hogar acogedor y sofisticado.',
      en: 'We transformed the living-dining room, the study and the main bedroom into spaces that combine function and elegance.\n\nWe built a palette of warm neutral tones, integrating custom furniture, considered lighting and details that bring comfort and personality. Each room was designed to deliver harmony and style, resulting in a welcoming, sophisticated home.',
    },
  },

  /* --- Fichas completas, pendientes de fotos --- */
  {
    slug: 'serenus',
    name: 'Serenus',
    subtitle: { es: 'Centro Médico de Mujer a Mujer', en: 'Woman to Woman Medical Center' },
    category: 'health',
    year: 2025,
    location: 'Manizales',
    area: '',
    published: false,
    cover: null,
    gallery: [],
    desc: {
      es: 'Desde el primer paso la experiencia comienza: un espacio que cautiva desde la recepción. Una imponente lámpara de curvas únicas ilumina el acceso y da la bienvenida a un ambiente pensado para el bienestar y la confianza.\n\nMateriales cálidos, detalles dorados, texturas naturales y luz indirecta se unen para crear un espacio moderno, elegante y acogedor, con una atmósfera sofisticada y coherente en cada rincón.',
      en: 'The experience begins with the first step: a space that captivates from reception. A striking lamp of singular curves lights the entrance and welcomes visitors into an environment designed for wellbeing and trust.\n\nWarm materials, golden details, natural textures and indirect light come together to create a modern, elegant and welcoming space, with a sophisticated atmosphere that holds up in every corner.',
    },
  },
  {
    slug: 'consultorio-longevidad',
    name: 'Dra. Daniela Acosta',
    subtitle: {
      es: 'Consultorio de antienvejecimiento y longevidad',
      en: 'Anti-ageing and longevity practice',
    },
    category: 'health',
    year: 2026,
    location: 'Manizales',
    area: '',
    published: false,
    cover: null,
    gallery: [],
    desc: {
      es: 'Diseñamos un espacio que refleja la filosofía de la medicina de la longevidad: entender el bienestar como un equilibrio entre salud, funcionalidad y calidad de vida.\n\nEl proyecto combina una estética contemporánea y minimalista con una paleta de materiales cálidos y atemporales, creando un ambiente de calma, confianza y bienestar que perdurará más allá de las tendencias.\n\nCada decisión de diseño fue pensada para ofrecer una experiencia acogedora tanto para los pacientes como para el equipo médico, sin dejar de cumplir rigurosamente con las especificaciones técnicas y normativas propias de los espacios de salud.',
      en: 'We designed a space that reflects the philosophy of longevity medicine: understanding wellbeing as a balance between health, function and quality of life.\n\nThe project combines a contemporary, minimal aesthetic with a palette of warm, timeless materials, creating an atmosphere of calm, confidence and wellbeing that will outlast trends.\n\nEvery design decision was made to offer a welcoming experience for patients and medical staff alike, while rigorously meeting the technical and regulatory requirements of healthcare spaces.',
    },
  },
  {
    slug: 'foret',
    name: 'Foret',
    subtitle: { es: 'Proyecto inmobiliario', en: 'Residential development' },
    category: 'architecture',
    year: 2026,
    location: 'Manizales',
    area: '4.828 m² diseñados y licenciados',
    published: false,
    cover: null,
    gallery: [],
    desc: {
      es: 'Inspirado en la tranquilidad y la riqueza natural de su entorno, FORET es un proyecto residencial concebido para ofrecer una forma de habitar donde la arquitectura y el paisaje se integran de manera armónica. Desde la concepción del proyecto hasta el diseño de los espacios interiores, cada decisión respondió a la búsqueda de una experiencia de vida contemporánea, funcional y atemporal.\n\nParticipamos en el desarrollo integral del proyecto: licenciamiento urbanístico y arquitectónico, diseño arquitectónico, interiorismo de zonas comunes y apartamentos modelo, especificación de acabados, diseño de cocinas, carpintería arquitectónica y acompañamiento durante el proceso de materialización.',
      en: 'Inspired by the calm and natural richness of its setting, FORET is a residential project conceived to offer a way of living where architecture and landscape integrate harmoniously. From the project’s conception to the design of its interiors, every decision pursued a contemporary, functional and timeless living experience.\n\nWe took part in the project’s integral development: urban and architectural licensing, architectural design, interior design of common areas and show apartments, finish specification, kitchen design, architectural joinery and support throughout construction.',
    },
  },
]

/** Proyectos visibles en la web (los que ya tienen fotos). */
export const projects = all.filter((p) => p.published)

/** Todas las fichas, incluidas las que esperan fotos. */
export const allProjects = all

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacent(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}
