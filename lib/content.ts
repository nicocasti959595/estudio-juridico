// Contenido central del sitio — Saavedra Iturralde & Asociados (demo)
// Generado y curado para una landing de estudio jurídico argentino.

export const brand = {
  name: "Saavedra Iturralde & Asociados",
  short: "Saavedra Iturralde",
  legal: "Saavedra Iturralde & Asociados",
  monogram: "SI",
  tagline: "Defendemos lo que importa. Te acompañamos en cada paso.",
  matricula: "Colegio Público de Abogados de la Capital Federal (CPACF)",
  foundedYear: "2006",
};

export const nav = [
  { label: "Áreas", href: "#areas" },
  { label: "El estudio", href: "#estudio" },
  { label: "Equipo", href: "#equipo" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Preguntas", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Estudio jurídico · Ciudad de Buenos Aires",
  titlePre: "Asesoramiento jurídico que está",
  titleHi: "de tu lado",
  subtitle:
    "Hace más de 18 años acompañamos a personas y familias de Buenos Aires. Te escuchamos, te explicamos con claridad y buscamos la mejor estrategia para tu caso.",
  ctaPrimary: "Consultá tu caso",
  ctaSecondary: "Conocé al estudio",
  microcopy: "No prometemos resultados. Buscamos la mejor estrategia para vos.",
  badges: ["Primera consulta sin cargo", "Atención online y presencial"],
};

export const trust = [
  "Colegio Público de Abogados de la CABA",
  "+18 años de trayectoria",
  "Atención directa y personalizada",
  "Primera consulta sin cargo",
  "Respondemos en 24 hs",
];

export type Area = {
  title: string;
  slug: string;
  icon: string;
  shortDesc: string;
  bullets: string[];
};

export const areas: Area[] = [
  {
    title: "Derecho Laboral",
    slug: "derecho-laboral",
    icon: "Briefcase",
    shortDesc:
      "Si tu trabajo no se respeta, te acompañamos. Defendemos tus derechos frente al despido, la falta de registro y los accidentes laborales.",
    bullets: [
      "Despidos, indemnizaciones y trabajo no registrado",
      "ART, accidentes de trabajo y enfermedades laborales",
      "Conflictos y deudas salariales",
    ],
  },
  {
    title: "Derecho de Familia",
    slug: "derecho-de-familia",
    icon: "HeartHandshake",
    shortDesc:
      "Cada familia tiene su historia. Te acompañamos con criterio y respeto en los momentos que más importan.",
    bullets: [
      "Divorcios y acuerdos de separación",
      "Alimentos, cuidado personal y régimen de comunicación",
      "Uniones convivenciales y filiación",
    ],
  },
  {
    title: "Sucesiones",
    slug: "sucesiones",
    icon: "ScrollText",
    shortDesc:
      "Ordenamos lo que un ser querido dejó. Te guiamos en cada paso del proceso sucesorio, con claridad y cuidado.",
    bullets: [
      "Sucesiones y declaratoria de herederos",
      "Inscripción de bienes y partición de la herencia",
      "Testamentos y planificación patrimonial",
    ],
  },
  {
    title: "Daños y Accidentes",
    slug: "danos-y-accidentes-de-transito",
    icon: "Car",
    shortDesc:
      "Si sufriste un accidente, no estás solo. Buscamos la mejor estrategia para reclamar lo que te corresponde.",
    bullets: [
      "Accidentes de tránsito y lesiones",
      "Gestión frente a compañías de seguros",
      "Indemnización por daños materiales y morales",
    ],
  },
  {
    title: "Civil y Comercial",
    slug: "civil-y-comercial",
    icon: "Scale",
    shortDesc:
      "Resolvemos los conflictos que afectan tu patrimonio y tus negocios, con criterio y respaldo profesional.",
    bullets: [
      "Cobro de deudas, ejecuciones y pagarés",
      "Conflictos entre socios y reclamos comerciales",
      "Responsabilidad civil e incumplimientos",
    ],
  },
  {
    title: "Derecho Penal",
    slug: "derecho-penal",
    icon: "Gavel",
    shortDesc:
      "En los momentos difíciles, te defendemos con compromiso y reserva. Estamos a tu lado en cada instancia.",
    bullets: [
      "Defensa penal y patrocinio a víctimas",
      "Excarcelaciones y medidas alternativas",
      "Denuncias y citaciones",
    ],
  },
  {
    title: "Defensa del Consumidor",
    slug: "defensa-del-consumidor",
    icon: "ShieldCheck",
    shortDesc:
      "Frente a empresas y bancos, hacemos valer tus derechos. Te acompañamos cuando algo no se cumple como debía.",
    bullets: [
      "Productos y servicios defectuosos",
      "Conflictos con bancos, tarjetas y telefonía",
      "Publicidad engañosa y cláusulas abusivas",
    ],
  },
  {
    title: "Contratos e Inmobiliario",
    slug: "contratos-e-inmobiliario",
    icon: "Home",
    shortDesc:
      "Tu inversión y tus acuerdos merecen respaldo. Te asesoramos para que cada operación quede bien protegida.",
    bullets: [
      "Alquileres, compraventa y boletos",
      "Conflictos entre locadores y locatarios",
      "Desalojos, escrituración y regularización",
    ],
  },
];

export const about = {
  eyebrow: "El estudio",
  heading: "Un estudio que te mira a los ojos",
  lead: "Detrás de cada caso hay una persona, y nuestro trabajo empieza por escucharte.",
  paragraphs: [
    "Saavedra Iturralde & Asociados nació en 2006 con una convicción simple: el derecho está para proteger a las personas, no para esconderse detrás de tecnicismos. Desde nuestras oficinas en la Ciudad de Buenos Aires acompañamos a quienes atraviesan momentos difíciles, con la seriedad que el caso exige y la cercanía que merecés.",
    "Trabajamos en equipo, cara a cara y sin vueltas. Te explicamos cada paso en palabras claras, analizamos tu situación con criterio y buscamos siempre la mejor estrategia para tus intereses. No prometemos atajos: te ofrecemos compromiso, dedicación y un respaldo profesional sostenido en el tiempo.",
  ],
  values: [
    {
      title: "Compromiso ético",
      desc: "Actuamos con transparencia y criterio. Te decimos lo que necesitás escuchar, no lo que querés oír.",
      icon: "Scale",
    },
    {
      title: "Cercanía real",
      desc: "Atención directa y trato humano. Hablás con tu abogado, no con un intermediario.",
      icon: "Handshake",
    },
    {
      title: "Respaldo profesional",
      desc: "Experiencia en los principales fueros y una estrategia pensada para cada caso.",
      icon: "ShieldCheck",
    },
  ],
  stats: [
    { value: "+1500", label: "Casos acompañados" },
    { value: "18", label: "Años de trayectoria" },
    { value: "8", label: "Áreas de práctica" },
    { value: "24h", label: "Respondemos tu consulta" },
  ],
};

export const whyUs = {
  eyebrow: "Por qué elegirnos",
  heading: "Razones para confiar tu caso en nosotros",
  points: [
    {
      title: "Atención personalizada",
      desc: "Cada caso tiene un abogado responsable que conoce tu situación en detalle. No sos un número de expediente: te explicamos cada paso sin tecnicismos.",
      icon: "UserCheck",
    },
    {
      title: "Experiencia y criterio",
      desc: "Años de trabajo en los principales fueros de CABA: laboral, familia, sucesiones, daños, civil, penal y consumidor. Buscamos siempre la mejor estrategia.",
      icon: "Scale",
    },
    {
      title: "Honorarios transparentes",
      desc: "Te informamos las condiciones desde la primera reunión, por escrito y sin sorpresas. Sabés con claridad cómo trabajamos y qué esperar.",
      icon: "FileText",
    },
    {
      title: "Primera consulta sin cargo",
      desc: "Te escuchamos, evaluamos tu caso y te orientamos con honestidad sobre los caminos posibles. Decidís con información y respaldo profesional.",
      icon: "MessageCircle",
    },
  ],
};

export const process = {
  eyebrow: "Cómo trabajamos",
  heading: "De la primera consulta a la resolución",
  steps: [
    {
      title: "Consulta inicial",
      desc: "Nos contás tu caso y te escuchamos con atención. Analizamos la situación y te explicamos, en palabras claras, dónde estás parado.",
    },
    {
      title: "Análisis y estrategia",
      desc: "Estudiamos la documentación y el fuero que corresponde. Definimos juntos la mejor estrategia, con honestidad sobre cada paso a seguir.",
    },
    {
      title: "Acompañamiento",
      desc: "Iniciamos las acciones y te representamos con criterio y dedicación. Te mantenemos informado sin que tengas que perseguir respuestas.",
    },
    {
      title: "Resolución y respaldo",
      desc: "Trabajamos para cerrar tu caso de la mejor manera posible. Y seguimos disponibles después, porque el respaldo no termina con la sentencia.",
    },
  ],
};

export const team = [
  {
    name: "Martín Saavedra Iturralde",
    initials: "MS",
    role: "Socio fundador",
    specialty: "Derecho Laboral y Litigios Complejos",
    bio: "Fundó el estudio con una idea simple: poner el criterio jurídico al servicio de las personas. Conduce los casos laborales de mayor complejidad, desde la primera consulta hasta la última instancia.",
    credentials: [
      "Abogado, Universidad de Buenos Aires (UBA)",
      "Mat. CPACF · Posgrado en Derecho del Trabajo (UBA)",
    ],
  },
  {
    name: "Carolina Ferreyra Lynch",
    initials: "CF",
    role: "Socia · Derecho de Familia",
    specialty: "Familia, Sucesiones y Cuidado Personal",
    bio: "Trabaja temas de familia con la cercanía que cada situación requiere y la firmeza que cada derecho exige. Te asesora en divorcios, alimentos, régimen de comunicación y sucesiones.",
    credentials: [
      "Abogada, Universidad Católica Argentina (UCA)",
      "Mat. CPACF · Especialización en Familia y Sucesiones",
    ],
  },
  {
    name: "Diego Mansilla Otero",
    initials: "DM",
    role: "Abogado senior · Daños y Penal",
    specialty: "Daños, Accidentes de Tránsito y Penal",
    bio: "Se especializa en accidentes de tránsito, reclamos por daños y defensa penal, donde cada detalle cuenta. Estudia cada expediente a fondo y te explica con claridad las opciones.",
    credentials: [
      "Abogado, Universidad Austral",
      "Mat. CPACF · Posgrado en Derecho de Daños",
    ],
  },
  {
    name: "Lucía Bregman Sosa",
    initials: "LB",
    role: "Abogada · Civil y Comercial",
    specialty: "Civil, Comercial, Inmobiliario y Consumidor",
    bio: "Acompaña a particulares y comercios en contratos, asuntos inmobiliarios y reclamos de consumo, anticipando los riesgos antes de que se conviertan en problemas. Enfoque preventivo y concreto.",
    credentials: [
      "Abogada, Universidad de Buenos Aires (UBA)",
      "Mat. CPACF · Posgrado en Derecho Empresario",
    ],
  },
];

export const ethical = {
  eyebrow: "Compromiso ético",
  statement: "No prometemos resultados. Buscamos la mejor estrategia para vos.",
  paragraph:
    "Las normas de ética profesional nos lo exigen, y también el respeto hacia vos. Lo que sí asumimos es un compromiso real: defender tus intereses con honestidad, explicarte cada paso sin tecnicismos y cuidar tu información con la reserva que merece.",
  points: [
    {
      icon: "Lock",
      title: "Secreto profesional",
      desc: "Todo lo que nos compartas queda protegido. Hablás con total confianza y reserva.",
    },
    {
      icon: "FileText",
      title: "Honorarios transparentes",
      desc: "Acordamos las condiciones por escrito y desde el inicio. Sin sorpresas ni letra chica.",
    },
    {
      icon: "Scale",
      title: "Honestidad ante todo",
      desc: "Te decimos lo que necesitás escuchar, con criterio profesional y sin falsas promesas.",
    },
  ],
};

export const testimonials = [
  {
    quote:
      "Llegué desorientada y con miedo. Me explicaron cada paso con palabras claras, sin promesas vacías. Sentí que defendían algo mío.",
    name: "Mariana L.",
    context: "Caso laboral · despido sin causa",
    location: "Caballito, CABA",
  },
  {
    quote:
      "Lo que más valoro es la honestidad. Me plantearon la estrategia con criterio y me explicaron los riesgos sin maquillarlos. Nunca me sentí solo.",
    name: "Gustavo P.",
    context: "Accidente de trabajo · ART",
    location: "Villa Urquiza, CABA",
  },
  {
    quote:
      "Un divorcio nunca es fácil. Me acompañaron con respeto y paciencia, cuidando sobre todo a mis hijos. Sentí respaldo de verdad.",
    name: "Carolina M.",
    context: "Familia · divorcio y alimentos",
    location: "Belgrano, CABA",
  },
  {
    quote:
      "Después del choque estaba perdido entre papeles y llamados. Ordenaron todo y se ocuparon de la parte pesada. Claridad de principio a fin.",
    name: "Damián R.",
    context: "Daños · accidente de tránsito",
    location: "Flores, CABA",
  },
  {
    quote:
      "Tras el fallecimiento de mi madre no sabía por dónde empezar. Me guiaron con calma y prolijidad en cada trámite. Profesionalismo con calidez.",
    name: "Silvia T.",
    context: "Sucesión",
    location: "Almagro, CABA",
  },
];

export const faq = [
  {
    q: "¿La primera consulta tiene costo o es gratuita?",
    a: "La primera consulta es una instancia para conocernos y entender tu situación. Te contamos desde el inicio si tiene costo y de cuánto se trata, sin sorpresas. La idea es que decidas con información clara y tranquila.",
  },
  {
    q: "¿Cómo trabajan los honorarios? ¿Existe el pacto de cuota litis?",
    a: "Acordamos los honorarios por escrito antes de empezar, según la complejidad y el tipo de caso. En ciertos asuntos es posible pactar cuota litis, donde parte de nuestros honorarios se vincula al resultado del juicio. Siempre te explicamos cada condición para que decidas informado.",
  },
  {
    q: "¿Cuánto puede demorar mi caso?",
    a: "Los plazos dependen del fuero, la complejidad y los tiempos de la Justicia, que no controlamos. Al analizar tu caso te damos una estimación realista y te mantenemos al tanto en cada etapa. Preferimos ser claros antes que prometer algo que no depende de nosotros.",
  },
  {
    q: "¿En qué zonas atienden? ¿Toman casos fuera de CABA?",
    a: "Nuestro estudio está en la Ciudad Autónoma de Buenos Aires y atendemos casos en CABA y zonas cercanas. Según el fuero y la materia, también podemos asesorarte en otras jurisdicciones. Contanos dónde estás y vemos juntos la mejor manera de acompañarte.",
  },
  {
    q: "¿Puedo hacer la consulta online?",
    a: "Sí. Ofrecemos consultas por videollamada o teléfono para que te sea más fácil, estés donde estés. Coordinamos un horario que te quede cómodo y trabajamos con la misma dedicación que en una reunión presencial.",
  },
  {
    q: "¿Qué documentación conviene llevar a la primera consulta?",
    a: "Llevá todo lo que tengas relacionado con tu situación: contratos, recibos, telegramas, escrituras, certificados médicos o cualquier comunicación relevante. Si te falta algún documento, no te preocupes: igual podemos empezar a orientarte. Cuanta más información, mejor evaluamos tu caso.",
  },
  {
    q: "¿Mi consulta es confidencial?",
    a: "Sí. Todo lo que nos compartas queda protegido por el secreto profesional, un deber ético y legal que respetamos sin excepciones. Podés hablar con confianza y total tranquilidad. Tu privacidad es parte de nuestro compromiso.",
  },
  {
    q: "¿Cómo inician el caso una vez que decido avanzar?",
    a: "Primero analizamos tu situación en detalle y definimos juntos la estrategia que mejor se ajusta a tus objetivos. Firmamos el acuerdo de honorarios, reunimos la documentación y damos los primeros pasos legales. Te acompañamos en cada etapa y te explicamos qué sigue.",
  },
];

export const contact = {
  eyebrow: "Contacto",
  heading: "Contanos tu caso. Te escuchamos.",
  subtitle:
    "Completá el formulario y te respondemos a la brevedad, o escribinos directo por WhatsApp. La primera consulta es sin cargo.",
  addressLine: "Av. Callao 1247, Piso 6",
  city: "Ciudad Autónoma de Buenos Aires",
  neighborhood: "Recoleta",
  phone: "+54 11 4815 6390",
  phoneHref: "+541148156390",
  whatsapp: "5491148156390",
  email: "consultas@saavedraiturralde.com.ar",
  hours: "Lunes a viernes de 9:00 a 18:00 h",
  mapsQuery: "Av. Callao 1247, Recoleta, Ciudad Autónoma de Buenos Aires, Argentina",
};

export const seo = {
  title: "Abogados en Buenos Aires | Saavedra Iturralde & Asociados",
  description:
    "Estudio jurídico en CABA. Te acompañamos en derecho laboral, familia, sucesiones, accidentes y más. Asesoramiento serio y cercano. Primera consulta sin cargo.",
  keywords: [
    "abogados buenos aires",
    "estudio jurídico CABA",
    "abogado laboral buenos aires",
    "abogado de familia caba",
    "abogado de despidos",
    "abogado sucesiones buenos aires",
    "accidentes de tránsito abogado",
    "abogado de divorcios caba",
    "asesoramiento legal buenos aires",
    "abogado civil y comercial",
    "abogado penal caba",
    "defensa del consumidor abogado",
  ],
  ogTitle: "Saavedra Iturralde & Asociados | Abogados en Buenos Aires",
  ogDescription:
    "Defendemos lo que importa. Te acompañamos en cada paso. Asesoramiento jurídico en laboral, familia, sucesiones y más, desde CABA.",
};

export const developer = {
  name: "IdeaWebX",
  url: "https://ideawebx.com",
};
