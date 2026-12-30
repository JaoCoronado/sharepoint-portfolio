// ── Modal images map ──
// w and h are the intrinsic sizes: they reserve the space before each image
// loads, so the modal never jumps under the reader.
const projectImages = {
  'project1-images': [
    { src: 'images/project1.1.webp', w: 1360, h: 767 },
    { src: 'images/project1.2.webp', w: 1354, h: 591 },
    { src: 'images/project1.3.webp', w: 554, h: 540 },
    { src: 'images/project1.4.webp', w: 603, h: 637 },
  ],
  'project2-images': [
    { src: 'images/project2.1.webp', w: 1322, h: 533 },
    { src: 'images/project2.2.webp', w: 1312, h: 620 },
    { src: 'images/project2.3.webp', w: 723, h: 438 },
    { src: 'images/project2.4.webp', w: 1310, h: 597 },
    { src: 'images/project2.5.webp', w: 1310, h: 569 },
  ],
  'project3-images': [
    { src: 'images/project3.1.webp', w: 997, h: 691 },
    { src: 'images/project3.2.webp', w: 957, h: 681 },
    { src: 'images/project3.3.webp', w: 1325, h: 506 },
    { src: 'images/project3.4.webp', w: 1319, h: 597 },
    { src: 'images/project3.5.webp', w: 1336, h: 525 },
    { src: 'images/project3.6.webp', w: 863, h: 490 },
    { src: 'images/project3.7.webp', w: 1266, h: 438 },
    { src: 'images/project3.8.webp', w: 1290, h: 370 },
    { src: 'images/project3.9.webp', w: 1175, h: 444 },
  ],
  'project4-images': [
    { src: 'images/project4.1.webp', w: 1600, h: 779 },
    { src: 'images/project4.2.webp', w: 1600, h: 868 },
    { src: 'images/project4.3.webp', w: 1600, h: 789 },
    { src: 'images/project4.4.webp', w: 1600, h: 614 },
    { src: 'images/project4.5.webp', w: 1600, h: 864 },
    { src: 'images/project4.6.webp', w: 1289, h: 544 },
    { src: 'images/project4.7.webp', w: 1308, h: 619 },
    { src: 'images/project4.8.webp', w: 1600, h: 796 },
  ],
  'project5-images': [
    { src: 'images/project5.1.webp', w: 1600, h: 719 },
    { src: 'images/project5.2.webp', w: 1600, h: 726 },
    { src: 'images/project5.3.webp', w: 1600, h: 696 },
  ],
  'project6-images': [
    { src: 'images/project6.1.webp', w: 1359, h: 484, alt: {
    en: 'Future You home page with a personal greeting, program banner and links to training and profile',
    es: 'Inicio de Future You con saludo personal, banner del programa y enlaces a formación y perfil' } },
  ],
  'project7-images': [
    { src: 'images/project7.1.webp', w: 653, h: 372, alt: {
    en: 'Nomination status page with four completed stages, from submission to final selection',
    es: 'Estado de la nominación con cuatro etapas completadas, desde el envío hasta la selección final' } },
    { src: 'images/project7.2.webp', w: 790, h: 442, alt: {
    en: 'Review dashboard with filters, nomination totals and a table with personal data blurred',
    es: 'Panel de revisión con filtros, totales de nominaciones y una tabla con datos personales difuminados' } },
    { src: 'images/project7.3.webp', w: 654, h: 371, alt: {
    en: 'First step of the nomination form, where employees choose a development program',
    es: 'Primer paso del formulario de nominación, donde se elige un programa de desarrollo' } },
  ],
  'project8-images': [
    { src: 'images/project8.1.webp', w: 1007, h: 622, alt: {
    en: 'Car rental offers from Hertz and Thrifty with prices and points',
    es: 'Ofertas de alquiler de autos de Hertz y Thrifty con precios y puntos' } },
    { src: 'images/project8.2.webp', w: 1014, h: 700, alt: {
    en: 'Car rental search form with location, dates, driver age and brand',
    es: 'Formulario de búsqueda de autos con lugar, fechas, edad del conductor y marca' } },
    { src: 'images/project8.3.webp', w: 1338, h: 594, alt: {
    en: 'Southwest home page with the flight search form',
    es: 'Página de inicio de Southwest con el buscador de vuelos' } },
  ],
};

// ── Translations ──
const translations = {
  en: {
    'hero-tagline':        'Senior Software Engineer at Omnicom. 6+ years building web applications, with deep expertise in SharePoint and Microsoft 365, for clients like AT&T and Southwest Airlines. AI-assisted development is part of my daily workflow.',
    'hero-cta-projects':   'View my work',
    'exp-section-title':   'Experience',
    'exp1-role':           'Senior Software Engineer',
    'exp1-period':         'Jul 2025 – May 2026',
    'exp1-type':           'Employee',
    'exp1-b1':             'Automated self-nomination workflows that handled 10,000+ interactions (nominations, reviews and selections), replacing manual follow-up with automated notifications, reminders and routing',
    'exp1-b2':             'Resolved critical SharePoint throttling bugs that blocked processing of 1,000+ records in batch operations',
    'exp2-role':           'SharePoint Developer',
    'exp2-period':         'Dec 2021 – Jul 2025',
    'exp2-type':           'Employee',
    'exp2-b1':             'Delivered 9 SPFx solutions in production for Claro\'s internal teams',
    'exp2-b2':             'Led end-to-end development of SharePoint portals, automated workflows, and data management tools',
    'exp3-role':           'SharePoint Developer',
    'exp3-period':         'Since Feb 2025',
    'exp3-type':           'Freelance',
    'exp3-b1':             'Built the main intranet portal for P10 Holdings with real-time stock data via Alphavantage API',
    'exp4-company':        'Independent Freelance',
    'exp4-role':           'SharePoint Developer',
    'exp4-period':         'Oct 2021 – Dec 2022',
    'exp4-type':           'Freelance',
    'exp4-b1':             'Delivered 3 end-to-end SharePoint and Power Platform projects autonomously',
    'exp5-role':           'Web Developer',
    'exp5-period':         'Jun 2020 – Sep 2021',
    'exp5-type':           'Employee',
    'exp5-b1':             'Developed web solutions and digital tools as part of an in-house product team',
    'exp1-b3':             'Built integrated solutions connecting SharePoint with Power Automate flows, Outlook, and Azure Functions across enterprise environments',
    'exp1-b4':             'Worked with React + TypeScript, Azure DevOps, GitHub repos, Veracode security scan pipelines, and Terraform-based infrastructure',
    'exp1-company-period': 'Jul 2025 – Present',
    'exp1-cr-client':      'Internal projects: Credera LATAM',
    'exp1-cr-role':        'Senior Software Engineer',
    'exp1-cr-period':      'Oct 2026 – Present',
    'exp1-cr-desc':        'Internal projects for the company, including the Credera LATAM intranet on modern SharePoint Online.',
    'exp1-sw-client':      'Client: Southwest Airlines',
    'exp1-sw-role':        'Senior Software Engineer',
    'exp1-sw-period':      'May 2026 – Oct 2026',
    'exp1-sw-desc':        'Developed features for the flight booking platform of a major US airline, built on micro frontends with React and TypeScript.',
    'exp1-sw-b1':          'Delivered third-party UI integrations and defect fixes in the booking confirmation flow, responsive across all breakpoints, in coordination with Product, UX and QA',
    'exp1-sw-b2':          'Coordinated and published releases of a shared component library through automated semantic-release pipelines consumed by the booking application',
    'exp1-sw-b3':          'Improved CI reliability by centralizing visual regression mocks in the shared library, reducing maintenance and flaky test failures',
    'exp1-sw-b4':          'Applied AI-assisted workflows with Kiro and Claude Code to analyze tickets and plan implementations, and built a Power Automate flow that routes GitLab MR notifications to Teams for the whole team',
    'exp2-b3':             'Designed component architecture and produced user documentation across Claro\'s internal projects',
    'exp3-b2':             'Managed portal content through SharePoint lists and libraries, integrating both internal and external data sources',
    'exp3-b3':             'Launched in February 2025 and kept supporting the portal over the following months',
    'exp4-b2':             'Handled full project delivery: requirements gathering, solution design, negotiation, and frontend development using JS, jQuery, Bootstrap, HTML5, and CSS3',
    'exp5-b2':             'Administered SharePoint Online environments — created and configured sites, lists, and Master Pages while defining technical requirements with clients',
    'proj-section-title':  'Selected ',
    'project1-title':      'Financial Operations Management',
    'project2-title':      'Company Voting System',
    'project3-title':      'Corporate Requests System',
    'project4-title':      'Corporate Intranet Portal',
    'project5-title':      'P10 Intranet Portal',
    'project6-title':      'Future You learning platform',
    'project7-title':      'Self Nomination Portal',
    'project8-title':      'Flight Booking Platform',
    'skills-title':        'Skills',
    'skill-cat1':          'SharePoint / M365',
    'skill-cat2':          'Web development',
    'skill-cat3':          'Power Platform',
    'skill-cat4':          'DevOps / Tools',
    'skill-cat5':          'APIs & data',
    'skill-cat6':          'AI-assisted development',
    'contact-title':       'Contact',
    'contact-tagline':     'Open to senior roles and freelance projects. I work remotely on US hours and I am open to discussing relocation.',
    'form-label-name':     'Name',
    'form-label-email':    'Email',
    'form-label-msg':      'Message',
    'form-submit':         'Send Message',
    'hero-cta-cv':         'Download CV (PDF)',
    'skip-link':           'Skip to content',
    'nav-about':           'About',
    'nav-experience':      'Experience',
    'nav-projects':        'Work',
    'nav-skills':          'Skills',
    'nav-contact':         'Contact',
    'certs-title':         'Certifications & courses',
    'cert3-name':          'Course Claude Code',
    'cert4-name':          'Advanced Full Stack Web Development',
    'cert5-name':          'Power Automate Course',
    'cert1-verify':        'Verify credential',
    'cert2-verify':        'Verify credential',
    'cert3-verify':        'Verify credential',
    'cert4-verify':        'Verify credential',
    'cert5-verify':        'Verify credential',
    'hero-location':       'Bogotá, Colombia (UTC-5) · English B2',
    'exp1-client':         'Client: AT&T',
    'exp3-client':         'Client: P10 Holdings',
    'exp2-client':         'Client: Claro (internal projects)',
    'card-client-p6':      'AT&T · Omnicom',
    'card-client-p7':      'AT&T · Omnicom',
    'card-client-p8':      'Southwest Airlines · Omnicom',
    'card-client-p4':      'Claro · Global Hitss',
    'card-client-p5':      'P10 Holdings · SIIMPL',
    'card-client-p1':      'Claro · Global Hitss',
    'card-client-p2':      'Claro · Global Hitss',
    'card-client-p3':      'Claro · Global Hitss',
    'hero-lead':           'Jair Coronado builds web applications and Microsoft 365 solutions for ',
    'hero-lead-em':        'enterprise teams.',
    'hero-availability':   'Open to remote roles on US hours or relocation',
    'proof1-figure':       '10+ SharePoint solutions',
    'proof1-label':        'built with SPFx (SharePoint Framework), running in production',
    'proof2-figure':       '10,000+ interactions',
    'proof2-label':        'nominations, reviews and selections on workflows I automated at AT&T',
    'proj-section-em':     'work',
    'case8-desc':          'Features on a micro frontends booking platform: third-party integrations in the confirmation flow and stronger visual regression tests in CI.',
    'case7-desc':          'Power Apps app for training program nominations, with open enrollment, supervisor review and HRBP approval.',
    'case6-desc':          'SPFx platform with personalized learning paths, career growth tracking and talent retention tools.',
    'more-title':          'More projects',
  },
  es: {
    'hero-tagline':        'Ingeniero de Software Senior en Omnicom. Más de 6 años construyendo aplicaciones web, con amplia experiencia en SharePoint y Microsoft 365, para clientes como AT&T y Southwest Airlines. El desarrollo asistido por IA es parte de mi día a día.',
    'hero-cta-projects':   'Ver mi trabajo',
    'exp-section-title':   'Experiencia',
    'exp1-role':           'Ingeniero de Software Senior',
    'exp1-period':         'Jul 2025 – May 2026',
    'exp1-type':           'Empleado',
    'exp1-b1':             'Automaticé flujos de auto-nominación que gestionaron más de 10.000 interacciones (nominaciones, revisiones y selecciones), reemplazando el seguimiento manual con notificaciones, recordatorios y asignación automáticos',
    'exp1-b2':             'Resolví bugs críticos de throttling en SharePoint que bloqueaban el procesamiento de más de 1,000 registros en operaciones batch',
    'exp2-role':           'Desarrollador SharePoint',
    'exp2-period':         'Dic 2021 – Jul 2025',
    'exp2-type':           'Empleado',
    'exp2-b1':             'Entregué 9 soluciones SPFx en producción para equipos internos de Claro',
    'exp2-b2':             'Lideré el desarrollo end-to-end de portales SharePoint, flujos automatizados y herramientas de gestión de datos',
    'exp3-role':           'Desarrollador SharePoint',
    'exp3-period':         'Desde feb 2025',
    'exp3-type':           'Freelance',
    'exp3-b1':             'Construí el portal intranet principal de P10 Holdings con datos bursátiles en tiempo real via Alphavantage API',
    'exp4-company':        'Freelance Independiente',
    'exp4-role':           'Desarrollador SharePoint',
    'exp4-period':         'Oct 2021 – Dic 2022',
    'exp4-type':           'Freelance',
    'exp4-b1':             'Entregué 3 proyectos end-to-end de SharePoint y Power Platform de forma autónoma',
    'exp5-role':           'Desarrollador Web',
    'exp5-period':         'Jun 2020 – Sep 2021',
    'exp5-type':           'Empleado',
    'exp5-b1':             'Desarrollé soluciones web y herramientas digitales como parte de un equipo de producto interno',
    'exp1-b3':             'Construí soluciones integradas conectando SharePoint con flujos de Power Automate, Outlook y Azure Functions en entornos enterprise',
    'exp1-b4':             'Trabajé con React + TypeScript, Azure DevOps, repositorios GitHub, pipelines de seguridad Veracode e infraestructura basada en Terraform',
    'exp1-company-period': 'Jul 2025 – Presente',
    'exp1-cr-client':      'Proyectos internos: Credera LATAM',
    'exp1-cr-role':        'Ingeniero de Software Senior',
    'exp1-cr-period':      'Oct 2026 – Presente',
    'exp1-cr-desc':        'Proyectos internos de la compañía, entre ellos la intranet de Credera LATAM en SharePoint Online moderno.',
    'exp1-sw-client':      'Cliente: Southwest Airlines',
    'exp1-sw-role':        'Ingeniero de Software Senior',
    'exp1-sw-period':      'May 2026 – Oct 2026',
    'exp1-sw-desc':        'Desarrollé funcionalidades para la plataforma de reservas de vuelos de una aerolínea importante de Estados Unidos, construida con micro frontends, React y TypeScript.',
    'exp1-sw-b1':          'Entregué integraciones de componentes de UI de terceros y correcciones de defectos en el flujo de confirmación de reserva, responsive en todos los breakpoints, en coordinación con Producto, UX y QA',
    'exp1-sw-b2':          'Coordiné y publiqué releases de una librería de componentes compartida mediante pipelines automatizados de semantic-release, consumidos por la aplicación de reservas',
    'exp1-sw-b3':          'Mejoré la confiabilidad del CI centralizando los mocks de regresión visual en la librería compartida, reduciendo el mantenimiento y las fallas intermitentes',
    'exp1-sw-b4':          'Apliqué flujos de trabajo asistidos por IA con Kiro y Claude Code para analizar tickets y planear implementaciones, y construí un flujo de Power Automate que envía las notificaciones de MRs de GitLab a Teams para todo el equipo',
    'exp2-b3':             'Diseñé arquitecturas de componentes y produje documentación de usuario para proyectos internos de Claro',
    'exp3-b2':             'Gestioné el contenido del portal mediante listas y bibliotecas de SharePoint, integrando fuentes de datos internas y externas',
    'exp3-b3':             'Lo lancé en febrero de 2025 y seguí dando soporte al portal en los meses siguientes',
    'exp4-b2':             'Gestioné la entrega end-to-end de proyectos: levantamiento de requerimientos, diseño de soluciones, negociación y desarrollo frontend con JS, jQuery, Bootstrap, HTML5 y CSS3',
    'exp5-b2':             'Administré entornos de SharePoint Online — creé y configuré sitios, listas y Master Pages mientras definía requerimientos técnicos con los clientes',
    'proj-section-title':  'Trabajo ',
    'project1-title':      'Gestión de Operaciones Financieras',
    'project2-title':      'Sistema de Votación Empresarial',
    'project3-title':      'Sistema de Solicitudes Corporativas',
    'project4-title':      'Portal de Intranet Corporativa',
    'project5-title':      'Portal Intranet P10',
    'project6-title':      'Future You: plataforma de aprendizaje',
    'project7-title':      'Portal de Auto-Nominación',
    'project8-title':      'Plataforma de Reservas de Vuelos',
    'skills-title':        'Habilidades',
    'skill-cat1':          'SharePoint / M365',
    'skill-cat2':          'Desarrollo web',
    'skill-cat3':          'Power Platform',
    'skill-cat4':          'DevOps / Herramientas',
    'skill-cat5':          'APIs y datos',
    'skill-cat6':          'Desarrollo asistido por IA',
    'contact-title':       'Contacto',
    'contact-tagline':     'Disponible para roles senior y proyectos freelance. Trabajo en remoto en horario de EE. UU. y estoy abierto a conversar sobre reubicación.',
    'form-label-name':     'Nombre',
    'form-label-email':    'Correo',
    'form-label-msg':      'Mensaje',
    'form-submit':         'Enviar Mensaje',
    'hero-cta-cv':         'Descargar CV (PDF, en inglés)',
    'skip-link':           'Saltar al contenido',
    'nav-about':           'Sobre mí',
    'nav-experience':      'Experiencia',
    'nav-projects':        'Trabajo',
    'nav-skills':          'Habilidades',
    'nav-contact':         'Contacto',
    'certs-title':         'Certificaciones y cursos',
    'cert3-name':          'Curso de Claude Code',
    'cert4-name':          'Desarrollo Web Full Stack nivel Avanzado',
    'cert5-name':          'Curso Power Automate',
    'cert1-verify':        'Ver credencial',
    'cert2-verify':        'Ver credencial',
    'cert3-verify':        'Ver credencial',
    'cert4-verify':        'Ver credencial',
    'cert5-verify':        'Ver credencial',
    'hero-location':       'Bogotá, Colombia (UTC-5) · Inglés B2',
    'exp1-client':         'Cliente: AT&T',
    'exp3-client':         'Cliente: P10 Holdings',
    'exp2-client':         'Cliente: Claro (proyectos internos)',
    'card-client-p6':      'AT&T · Omnicom',
    'card-client-p7':      'AT&T · Omnicom',
    'card-client-p8':      'Southwest Airlines · Omnicom',
    'card-client-p4':      'Claro · Global Hitss',
    'card-client-p5':      'P10 Holdings · SIIMPL',
    'card-client-p1':      'Claro · Global Hitss',
    'card-client-p2':      'Claro · Global Hitss',
    'card-client-p3':      'Claro · Global Hitss',
    'hero-lead':           'Jair Coronado construye aplicaciones web y soluciones de Microsoft 365 para ',
    'hero-lead-em':        'grandes empresas.',
    'hero-availability':   'Abierto a trabajo remoto en horario de EE. UU. o reubicación',
    'proof1-figure':       'Más de 10 soluciones SharePoint',
    'proof1-label':        'hechas con SPFx (SharePoint Framework), en producción',
    'proof2-figure':       '10.000+ interacciones',
    'proof2-label':        'nominaciones, revisiones y selecciones en flujos que automaticé en AT&T',
    'proj-section-em':     'destacado',
    'case8-desc':          'Funcionalidades en una plataforma de reservas con micro frontends: integraciones de terceros en el flujo de confirmación y pruebas de regresión visual más sólidas en CI.',
    'case7-desc':          'App en Power Apps para nominaciones a programas de formación, con inscripción abierta, revisión del supervisor y aprobación de HRBP.',
    'case6-desc':          'Plataforma SPFx con rutas de aprendizaje personalizadas, seguimiento del crecimiento profesional y herramientas de retención de talento.',
    'more-title':          'Más proyectos',
  },
};

// Long project descriptions, shown only inside the screenshots modal.
const modalDescs = {
  en: {
    'project1-desc': 'Developed a SharePoint-based system using JavaScript, CSS, and HTML for web components, Power Automate for document creation and approvals, and SharePoint Online for secure storage.',
    'project2-desc': 'Designed a secure voting system using SharePoint, JavaScript, and Bootstrap, implementing real-time reporting and encrypted voting processes.',
    'project3-desc': 'Created a ticketing system for pricing offers and product management, integrated with Power Automate for approvals and Excel exports.',
    'project4-desc': 'Migrated a legacy intranet to SharePoint using SPFx, React, and TypeScript, enabling role-based content management and scalable deployment.',
    'project5-desc': 'Created an intranet portal for P10 Holdings with real-time stock ticker and SharePoint-based content management.',
    'project6-desc': 'Developed an SPFx platform for AT&T enabling personalized learning paths, career growth tracking, and talent retention tools to help collaborators grow within the company. Built with SPFx and Power Automate, across separate development/QA and production environments. The screenshot shows the development site.',
    'project8-desc': 'Built features for a flight booking platform on a micro frontends architecture, integrating third-party components into the confirmation flow and strengthening visual regression testing in CI. Worked with React and TypeScript, using Kiro and Claude Code to analyze and implement tickets.',
    'project7-desc': 'Built a Power Apps solution to track self-nomination workflows for training courses — covering open access enrollment, supervisor review, and HRBP approval stages.',
  },
  es: {
    'project1-desc': 'Desarrollé un sistema basado en SharePoint usando JavaScript, CSS y HTML para componentes web, Power Automate para creación y aprobación de documentos, y SharePoint Online para almacenamiento seguro.',
    'project2-desc': 'Diseñé un sistema de votación seguro usando SharePoint, JavaScript y Bootstrap, implementando reportes en tiempo real y procesos de votación cifrados.',
    'project3-desc': 'Creé un sistema de gestión de solicitudes y ofertas de precios integrado con Power Automate para aprobaciones y exportaciones a Excel.',
    'project4-desc': 'Migré una intranet heredada a SharePoint con SPFx, React y TypeScript, habilitando gestión de contenido por roles y despliegue escalable.',
    'project5-desc': 'Creé un portal intranet para P10 Holdings con ticker bursátil en tiempo real y gestión de contenido basada en SharePoint.',
    'project6-desc': 'Desarrollé una plataforma SPFx para AT&T con rutas de aprendizaje personalizadas, seguimiento de crecimiento profesional y herramientas de retención de talento. Construida con SPFx y Power Automate, en ambientes separados de desarrollo/QA y producción. La captura muestra el sitio de desarrollo.',
    'project8-desc': 'Desarrollé funcionalidades para una plataforma de reservas de vuelos con arquitectura de micro frontends, integrando componentes de terceros en el flujo de confirmación y fortaleciendo las pruebas de regresión visual en CI. Trabajé con React y TypeScript, apoyado en Kiro y Claude Code para el análisis y la implementación de tickets.',
    'project7-desc': 'Desarrollé una solución en Power Apps para gestionar nominaciones a cursos de formación, incluyendo acceso abierto, revisión de supervisores y aprobación de HRBPs.',
  },
};

// Short case notes for the featured projects, shown in the modal under the
// description. Only facts already stated in Experience. A project without an
// entry (Future You, for now) simply shows no case block.
const modalCases = {
  en: {
    project8: {
      role:   'Frontend work on the booking confirmation flow: third-party UI integrations, defect fixes, and releases of the shared component library through semantic-release.',
      result: 'Steadier CI: visual regression mocks centralized in the shared library, with less maintenance and fewer flaky failures.',
    },
    project7: {
      role:   'Built the Power Apps solution and the automated nomination workflows behind it, from open enrollment to supervisor review and HRBP approval.',
      result: '10,000+ interactions handled across nominations, reviews and selections, with automated notifications, reminders and routing. The latest cycle closed in April 2026.',
    },
  },
  es: {
    project8: {
      role:   'Trabajo frontend en el flujo de confirmación de reserva: integraciones de UI de terceros, corrección de defectos y releases de la librería de componentes compartida con semantic-release.',
      result: 'Un CI más estable: los mocks de regresión visual quedaron centralizados en la librería compartida, con menos mantenimiento y menos fallas intermitentes.',
    },
    project7: {
      role:   'Desarrollé la solución en Power Apps y los flujos automatizados de nominación que la sostienen, desde la inscripción abierta hasta la revisión del supervisor y la aprobación de HRBP.',
      result: 'Más de 10.000 interacciones entre nominaciones, revisiones y selecciones, con notificaciones, recordatorios y asignación automáticos. El último ciclo cerró en abril de 2026.',
    },
  },
};

// Alt text of the image band. The images are the buttons' accessible names,
// so they switch language with the rest of the page.
const altTexts = {
  en: {
    'tile8-img': 'Flight Booking Platform: car rental step of the Southwest booking confirmation flow',
    'tile7-img': 'Self Nomination Portal for AT&T',
    'tile6-img': 'Future You learning platform for AT&T',
  },
  es: {
    'tile8-img': 'Plataforma de Reservas de Vuelos: paso de alquiler de autos en la confirmación de reserva de Southwest',
    'tile7-img': 'Portal de Auto-Nominación para AT&T',
    'tile6-img': 'Future You: plataforma de aprendizaje para AT&T',
  },
};

const placeholders = {
  en: {
    'form-name':    'Your name',
    'form-message': 'Tell me about your project or opportunity…',
  },
  es: {
    'form-name':    'Tu nombre',
    'form-message': 'Cuéntame sobre tu proyecto u oportunidad…',
  },
};

const messages = {
  en: {
    sending: 'Sending…',
    success: 'Message sent! I’ll get back to you soon.',
    error:   'Something went wrong. Please email me directly.',
  },
  es: {
    sending: 'Enviando…',
    success: 'Mensaje enviado. Te responderé pronto.',
    error:   'Algo salió mal. Escríbeme directamente por correo.',
  },
};

// Strings that are not element textContent (aria-labels, alt text, modal UI).
// Kept apart from `translations` because they have no matching element id.
const uiStrings = {
  en: {
    docTitle:    'Jair Y. Coronado A. · Software Engineer, SharePoint & Microsoft 365',
    docDesc:     'Senior Software Engineer & SharePoint Developer. SPFx, Power Platform, React, TypeScript. 6+ years building Microsoft 365 solutions for enterprise clients.',
    navLabel:    'Primary',
    cardCue:     'See the screens',
    themeToggle: 'Dark mode',
    modalClose:  'Close',
    modalPrev:   (label) => 'Previous project: ' + label,
    modalNext:   (label) => 'Next project: ' + label,
    modalCount:  (i, n) => 'Project ' + i + ' of ' + n,
    modalEmpty:  'No additional images available.',
    modalLabel:  (label) => label + ', screenshots',
    imageAlt:    (label, i, n) => label + ', screenshot ' + i + ' of ' + n,
    menuOpen:    'Open menu',
    menuClose:   'Close menu',
    zoomHint:    'Tap a screenshot to open it full size.',
    caseRole:    'My part',
    caseResult:  'Result',
  },
  es: {
    docTitle:    'Jair Y. Coronado A. · Ingeniero de Software, SharePoint y Microsoft 365',
    docDesc:     'Ingeniero de Software Senior y Desarrollador SharePoint. SPFx, Power Platform, React, TypeScript. Más de 6 años construyendo soluciones Microsoft 365 para clientes enterprise.',
    navLabel:    'Principal',
    cardCue:     'Ver pantallas',
    themeToggle: 'Modo oscuro',
    modalClose:  'Cerrar',
    modalPrev:   (label) => 'Proyecto anterior: ' + label,
    modalNext:   (label) => 'Proyecto siguiente: ' + label,
    modalCount:  (i, n) => 'Proyecto ' + i + ' de ' + n,
    modalEmpty:  'No hay imágenes adicionales disponibles.',
    modalLabel:  (label) => label + ', capturas',
    imageAlt:    (label, i, n) => label + ', captura ' + i + ' de ' + n,
    menuOpen:    'Abrir menú',
    menuClose:   'Cerrar menú',
    zoomHint:    'Toca una captura para verla a tamaño completo.',
    caseRole:    'Mi parte',
    caseResult:  'Resultado',
  },
};

function currentUi() {
  return uiStrings[document.documentElement.lang === 'es' ? 'es' : 'en'];
}

// ── View transitions ──
// One runner for every animated change of state. The browser snapshots the old
// view, runs `update`, and animates to the new one. Without support, or with
// reduced motion, `update` just runs and the page behaves as it always did.
let activeTransition = null;

function canAnimate() {
  return typeof document.startViewTransition === 'function'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Finish whatever is running, right now. The browser calls `update` a frame
// late, so a fast second click or key press must not act on the old state.
function settleTransition() {
  if (!activeTransition) return;
  const { run, end, handle } = activeTransition;
  run();
  end();
  handle.skipTransition();
}

function withTransition(kind, update) {
  settleTransition();
  if (!canAnimate()) { update(); return; }
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    update();
  };
  const root = document.documentElement;
  root.dataset.vt = kind;
  const current = { run, handle: null, end: null };
  current.end = () => {
    if (activeTransition !== current) return;
    activeTransition = null;
    delete root.dataset.vt;
    clearShared();
  };
  activeTransition = current;
  current.handle = document.startViewTransition(run);
  // `ready` rejects when a transition is skipped. That is expected.
  current.handle.ready.catch(() => {});
  current.handle.finished.then(current.end, current.end);
}

// Elements that carry a view-transition-name. A name must be unique on the
// page, so it moves from the origin to the modal (or back) during `update`.
let sharedEls = [];

function clearShared() {
  sharedEls.forEach((el) => {
    el.style.viewTransitionName = '';
    el.style.clipPath = '';
  });
  sharedEls = [];
}

function share(pair) {
  clearShared();
  if (!pair || !pair.el) return;
  pair.el.style.viewTransitionName = pair.name;
  sharedEls.push(pair.el);
}

// ── Global modal (must be window-scoped for inline onclick) ──
let modalHideTimer = null;
let modalBase = null;     // 'project8'
let modalTrigger = null;  // the row or image tile it belongs to

// The list on the page is the single source for the previous / next order.
function projectOrder() {
  return Array.from(document.querySelectorAll('.work-list [id^="project"][id$="-title"]'))
    .map((el) => el.id.replace('-title', ''));
}

function projectLabel(base) {
  const el = document.getElementById(base + '-title');
  return el ? el.textContent.trim() : 'Project';
}

// What travels between the page and the modal: the picture when it was opened
// from an image tile, the title when it was opened from the list.
function originPair() {
  if (!modalTrigger) return null;
  if (modalTrigger.classList.contains('work-tile')) return { name: 'project-media', el: modalTrigger };
  return { name: 'project-title', el: modalTrigger.querySelector('.case-title, .more-name') };
}

function modalPair() {
  if (!modalTrigger) return null;
  const content = document.getElementById('modal-content');
  const isTile = modalTrigger.classList.contains('work-tile');
  const el = content.querySelector(isTile ? 'img' : '.modal-title');
  if (!el) return null;
  // A moving element is not clipped by its scroll container, so whatever lies
  // below the panel's edge is cut from the element itself. On most laptops the
  // first screenshot runs past that edge. Scrolled out of view, it stays put.
  const a = el.getBoundingClientRect();
  const b = content.getBoundingClientRect();
  const hidden = Math.max(0, a.bottom - b.bottom);
  if (a.top < b.top - 1 || hidden > a.height * 0.7) return null;
  if (hidden > 0) el.style.clipPath = 'inset(0 0 ' + hidden + 'px 0)';
  return { name: isTile ? 'project-media' : 'project-title', el };
}

function setPageInert(on) {
  const modal = document.getElementById('modal');
  Array.from(document.body.children).forEach((el) => {
    if (el === modal || el.tagName === 'SCRIPT') return;
    if (on) el.setAttribute('inert', '');
    else el.removeAttribute('inert');
  });
}

// Hiding the page scrollbar widens the page. Hand the width back as padding so
// nothing behind the modal shifts sideways.
function lockScroll(on) {
  const gap = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.paddingRight = on && gap > 0 ? gap + 'px' : '';
  document.body.style.overflow = on ? 'hidden' : '';
}

// The .open class only drives the fade and lands a frame late, so keyboard
// handling reads this flag, which is set the moment the modal opens.
function isModalOpen() {
  return document.getElementById('modal').dataset.open === 'true';
}

// Open, or about to be: the opening animation sets the flag a frame late.
function modalActive() {
  return isModalOpen() || document.documentElement.dataset.vt === 'open';
}

function renderModal(base) {
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  const ui = currentUi();
  const label = projectLabel(base);
  const descText = (modalDescs[document.documentElement.lang] || modalDescs.en)[base + '-desc'];
  modalBase = base;
  modalContent.textContent = '';
  modalContent.scrollTop = 0;

  const heading = document.createElement('h3');
  heading.className = 'modal-title';
  heading.textContent = label;
  modalContent.appendChild(heading);
  if (descText) {
    const desc = document.createElement('p');
    desc.className = 'modal-desc';
    desc.textContent = descText;
    modalContent.appendChild(desc);
  }

  // Placed after the first screenshot: that picture travels from the page and
  // must stay inside the panel, even on a short window.
  const caseNote = (modalCases[document.documentElement.lang] || modalCases.en)[base];
  let caseList = null;
  if (caseNote) {
    caseList = document.createElement('dl');
    caseList.className = 'modal-case';
    [[ui.caseRole, caseNote.role], [ui.caseResult, caseNote.result]].forEach(([term, text]) => {
      const dt = document.createElement('dt');
      dt.textContent = term;
      const dd = document.createElement('dd');
      dd.textContent = text;
      caseList.append(dt, dd);
    });
  }

  const images = projectImages[base + '-images'];
  if (images && images.length > 0) {
    // Only shown on touch screens, where the screenshots are too small to read.
    const hint = document.createElement('p');
    hint.className = 'modal-zoom-hint';
    hint.textContent = ui.zoomHint;
    modalContent.appendChild(hint);
    images.forEach((image, i) => {
      const img = document.createElement('img');
      // The first image is part of the animation, so it must be painted in
      // the snapshot. The rest load as the reader reaches them.
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.decoding = i === 0 ? 'sync' : 'async';
      img.width = image.w;
      img.height = image.h;
      img.alt = (image.alt && image.alt[document.documentElement.lang])
        || ui.imageAlt(label, i + 1, images.length);
      img.src = image.src;
      modalContent.appendChild(img);
      if (i === 0 && caseList) modalContent.appendChild(caseList);
    });
  } else {
    if (caseList) modalContent.appendChild(caseList);
    const empty = document.createElement('p');
    empty.className = 'modal-empty';
    empty.textContent = ui.modalEmpty;
    modalContent.appendChild(empty);
  }
  modal.setAttribute('aria-label', ui.modalLabel(label));

  const order = projectOrder();
  const at = order.indexOf(base);
  const prev = order[(at - 1 + order.length) % order.length];
  const next = order[(at + 1) % order.length];
  document.getElementById('modal-count').textContent = ui.modalCount(at + 1, order.length);
  modal.querySelector('.modal-prev').setAttribute('aria-label', ui.modalPrev(projectLabel(prev)));
  modal.querySelector('.modal-next').setAttribute('aria-label', ui.modalNext(projectLabel(next)));
  modal.querySelector('.close').setAttribute('aria-label', ui.modalClose);
  // Fetch the neighbours' first image so the crossfade has something to show.
  [prev, next].forEach((id) => {
    const first = (projectImages[id + '-images'] || [])[0];
    if (first) new Image().src = first.src;
  });
}

window.openModal = function (projectId, trigger) {
  settleTransition();
  const modal = document.getElementById('modal');
  const base = projectId.replace('-images', '');
  clearTimeout(modalHideTimer);
  modalTrigger = trigger || document.activeElement.closest('.work-tile, .case-row, .more-row');
  const animated = canAnimate();
  if (animated) share(originPair());
  withTransition('open', () => {
    lockScroll(true);
    modal.style.display = 'block';
    modal.dataset.open = 'true';
    renderModal(base);
    setPageInert(true);
    if (animated) {
      modal.classList.add('open');
      share(modalPair());
    } else {
      requestAnimationFrame(() => { if (isModalOpen()) modal.classList.add('open'); });
    }
    modal.querySelector('.close').focus({ preventScroll: true });
  });
};

// Previous / next without going back to the list. The ends wrap around.
window.stepModal = function (delta) {
  settleTransition();
  if (!isModalOpen()) return;
  const order = projectOrder();
  const base = order[(order.indexOf(modalBase) + delta + order.length) % order.length];
  withTransition('step', () => {
    renderModal(base);
    // Closing returns to the project on screen, not to the one first opened.
    modalTrigger = document.getElementById(base + '-title').closest('button');
  });
};

window.closeModal = function () {
  settleTransition();
  const modal = document.getElementById('modal');
  if (!isModalOpen()) return;
  const animated = canAnimate();
  if (animated) share(modalPair());
  withTransition('close', () => {
    modal.dataset.open = 'false';
    modal.classList.remove('open');
    lockScroll(false);
    setPageInert(false);
    clearTimeout(modalHideTimer);
    if (animated) modal.style.display = 'none';
    else modalHideTimer = setTimeout(() => { modal.style.display = 'none'; }, 200);
    const back = modalTrigger;
    if (back) {
      back.focus({ preventScroll: true });
      // Only moves the page when the row is off screen, after previous / next.
      back.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
    // The name goes back only if something left the modal with it.
    if (animated && sharedEls.length) share(originPair());
    modalTrigger = null;
  });
};

// Keep Tab / Shift+Tab inside the open modal.
function trapModalFocus(e) {
  settleTransition();
  const modal = document.getElementById('modal');
  if (!isModalOpen()) return;
  const focusable = Array.from(modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )).filter((el) => !el.disabled);
  if (focusable.length === 0) { e.preventDefault(); return; }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (!modal.contains(active)) {
    e.preventDefault();
    first.focus();
  } else if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
  }
}

document.addEventListener('DOMContentLoaded', function () {

  // ── Dark mode ──
  const themeToggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
  }
  themeToggle.setAttribute('aria-pressed', String(saved === 'dark'));
  themeToggle.addEventListener('click', function () {
    withTransition('theme', function () {
      const isDark = document.body.classList.toggle('dark');
      themeToggle.setAttribute('aria-pressed', String(isDark));
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  });

  // ── Language toggle ──
  const languageToggle = document.getElementById('languageToggle');

  function detectInitialLang() {
    // Default to English for international recruiters; only honor an explicit
    // previous choice saved by the visitor.
    const savedLang = localStorage.getItem('lang');
    if (savedLang === 'en' || savedLang === 'es') return savedLang;
    return 'en';
  }

  let currentLang = detectInitialLang();

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    // The button always advertises the OTHER language you can switch to.
    languageToggle.textContent = lang === 'en' ? 'Español' : 'English';
    languageToggle.setAttribute('lang', lang === 'en' ? 'es' : 'en');
    const ui = uiStrings[lang];
    themeToggle.setAttribute('aria-label', ui.themeToggle);
    document.title = ui.docTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', ui.docDesc);
    const mainNavEl = document.getElementById('mainNav');
    if (mainNavEl) mainNavEl.setAttribute('aria-label', ui.navLabel);
    const menuBtn = document.getElementById('menuToggle');
    if (menuBtn) {
      const open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-label', open ? ui.menuClose : ui.menuOpen);
    }
    document.querySelectorAll('.card-cue').forEach((cue) => {
      cue.firstChild.nodeValue = ui.cardCue + ' ';
    });
    const modalClose = document.querySelector('#modal .close');
    if (modalClose) modalClose.setAttribute('aria-label', ui.modalClose);
    Object.entries(translations[lang]).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    });
    Object.entries(altTexts[lang]).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('alt', text);
    });
    Object.entries(placeholders[lang]).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('placeholder', text);
    });
  }

  applyLanguage(currentLang);

  languageToggle.addEventListener('click', function () {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    localStorage.setItem('lang', currentLang);
    withTransition('lang', () => applyLanguage(currentLang));
  });

  // ── Scroll spy: highlight active nav link ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((section) => spyObserver.observe(section));

  // ── Nav scroll shadow ──
  const mainNav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    mainNav.style.boxShadow = window.scrollY > 10
      ? '0 2px 16px rgba(0,0,0,0.12)'
      : 'none';
  }, { passive: true });

  // ── Contact form (Formspree AJAX) ──
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn    = document.getElementById('sendButton');
      const status = document.getElementById('formStatus');
      if (btn.getAttribute('aria-busy') === 'true') return;
      const t = messages[currentLang] || messages.en;
      btn.setAttribute('aria-busy', 'true');
      status.className = 'form-status';
      status.textContent = t.sending;
      // A quick reply skips the spinner; once shown it stays long enough to read.
      let shownAt = null;
      const reveal = setTimeout(() => {
        btn.dataset.state = 'loading';
        shownAt = performance.now();
      }, 300);
      let ok = false;
      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' },
        });
        ok = res.ok;
      } catch { /* offline or blocked: reported below */ }
      clearTimeout(reveal);
      if (shownAt !== null) await sleep(Math.max(0, 500 - (performance.now() - shownAt)));
      status.className = 'form-status ' + (ok ? 'success' : 'error');
      status.textContent = ok ? t.success : t.error;
      if (ok) {
        contactForm.reset();
        btn.dataset.state = 'done';
        await sleep(1100);
      }
      btn.dataset.state = 'idle';
      btn.removeAttribute('aria-busy');
    });
  }

  // ── Modal: close on backdrop or Escape ──
  document.getElementById('modal').addEventListener('click', function (e) {
    if (e.target === this) window.closeModal();
  });

  // On touch screens a screenshot opens full size in a new tab, where it can
  // be pinch-zoomed. On a desktop the modal already shows it large enough.
  const coarsePointer = window.matchMedia('(pointer: coarse)');
  document.getElementById('modal-content').addEventListener('click', function (e) {
    const img = e.target.closest('img');
    if (!img || !coarsePointer.matches) return;
    window.open(img.currentSrc || img.src, '_blank', 'noopener');
  });

  // ── Mobile menu ──
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.getElementById('navLinks');

  function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? currentUi().menuClose : currentUi().menuOpen);
    navList.classList.toggle('open', open);
  }

  function menuOpen() {
    return menuToggle.getAttribute('aria-expanded') === 'true';
  }

  menuToggle.addEventListener('click', () => setMenu(!menuOpen()));
  navList.addEventListener('click', (e) => {
    if (e.target.closest('.nav-link')) setMenu(false);
  });
  document.addEventListener('click', (e) => {
    if (menuOpen() && !mainNav.contains(e.target)) setMenu(false);
  });
  // Widening past the breakpoint shows the inline links, so the panel resets.
  window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenu(false));

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen()) {
      setMenu(false);
      menuToggle.focus();
      return;
    }
    if (e.key === 'Escape') window.closeModal();
    // stepModal finishes a pending open first and ignores a closed modal.
    else if (e.key === 'ArrowLeft' && modalActive()) window.stepModal(-1);
    else if (e.key === 'ArrowRight' && modalActive()) window.stepModal(1);
    else if (e.key === 'Tab') trapModalFocus(e);
  });

  // ── Analytics: count CV downloads as an event ──
  // The link carries both `download` and `target="_blank"`, so this document
  // is never unloaded and an ordinary call has time to finish — no beacon
  // needed. The guard is for the other race: count.js is async, so a fast
  // click can land before it exists, and an adblocker may mean it never does.
  const cvLink = document.querySelector('.btn-cv');
  if (cvLink) {
    cvLink.addEventListener('click', function () {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({
          path:  'cv-download',
          title: 'CV download',
          event: true,
        });
      }
    });
  }
});
