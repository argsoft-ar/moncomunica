import { useState } from 'react';
import { Header } from './components/common/Header/Header';
import { HeroSection } from './components/common/HeroSection/HeroSection';
import { PortfolioSection } from './components/features/PortfolioSection/PortfolioSection';
import { ServicesSection } from './components/features/ServicesSection/ServicesSection';
import { AboutSection } from './components/features/AboutSection/AboutSection';
import { ContactSection } from './components/features/ContactSection/ContactSection';
import { Footer } from './components/common/Footer/Footer';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp/FloatingWhatsApp';
import type { Project } from './components/features/PortfolioSection/PortfolioSection.types';
import type { Service } from './components/features/ServicesSection/ServicesSection.types';
import { getCloudinaryUrl } from './utils/cloudinary';

// ==========================================
// 1. DATOS DE HERO (PÁGINA 1 DEL PDF)
// ==========================================
const heroData = {
  description:
    'Somos un estudio de comunicación y diseño que combina estrategia, creatividad e identidad visual para construir marcas con personalidad y valor.',
  primaryCtaText: 'Conocé nuestros proyectos',
  primaryCtaHref: '#proyectos',
  secondaryCtaText: 'Hablemos de tu marca',
  secondaryCtaHref: '#contacto',
  imageSrc: getCloudinaryUrl(
    'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341042/MON_COMUNICACION_30_ctgp77.jpg'
  ),
  badgeImageSrc: '/images/logo-sn-marron.png',
};

// ==========================================
// 2. DATOS DE PROYECTOS (EDITORIAL SHOWCASE)
// ==========================================
const portfolioProjects: Project[] = [
  {
    id: '1',
    title: 'Identidad & Papelería',
    category: 'Identidad Visual',
    imageUrl: getCloudinaryUrl(
      'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341042/MON_COMUNICACION_4_rceyw1.jpg'
    ),
  },
  {
    id: '2',
    title: 'Dirección de Arte & Diseño',
    category: 'Diseño Editorial',
    imageUrl: getCloudinaryUrl(
      'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341042/MON_COMUNICACION_3_ppd130.jpg'
    ),
  },
  {
    id: '3',
    title: 'Campaña Visual & Packaging',
    category: 'Branding',
    imageUrl: getCloudinaryUrl(
      'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341043/MON_COMUNICACION_11_rnfjml.jpg'
    ),
  },
  {
    id: '4',
    title: 'Estrategia Digital & Contenidos',
    category: 'Redes Sociales',
    imageUrl: getCloudinaryUrl(
      'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341041/PAO_30_flrltz.jpg'
    ),
  },
  {
    id: '5',
    title: 'Producción de Fotografía',
    category: 'Fotografía & Video',
    imageUrl: getCloudinaryUrl(
      'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341041/PAO_35_hk7fjw.jpg'
    ),
  },
];

// ==========================================
// 3. DATOS DE SERVICIOS (PÁGINAS 1, 2 Y 3 DEL PDF)
// ==========================================
const servicesData: Service[] = [
  {
    id: '1',
    serviceKey: 'identidad',
    title: 'Branding | Diseño gráfico',
    description:
      'Creamos identidades visuales que reflejan la esencia de cada marca y construyen una comunicación coherente.',
    ctaText: 'Quiero trabajar mi identidad',
    ctaHref: '#contacto',
    featuresTitle: 'Lo que hacemos:',
    features: [
      'Identidad visual y logotipo.',
      'Paleta de colores y tipografías.',
      'Manual de marca.',
      'Papelería corporativa.',
      'Diseño gráfico para redes sociales.',
      'Piezas de comunicación.',
    ],
  },
  {
    id: '2',
    serviceKey: 'contenido',
    title: 'Producción de fotografía y video',
    description:
      'Creamos contenido visual que muestra la personalidad de tu marca y conecta con tu público.',
    ctaText: 'Quiero crear contenido',
    ctaHref: '#contacto',
    featuresTitle: 'Lo que hacemos:',
    features: [
      'Fotografía de productos y espacios.',
      'Grabación de contenido.',
      'Reels y videos promocionales.',
      'Edición de videos.',
    ],
  },
  {
    id: '3',
    serviceKey: 'redes',
    title: 'Gestión de redes sociales',
    description:
      'Desarrollamos estrategias de contenido para fortalecer tu marca y conectar con tu comunidad.',
    ctaText: 'Quiero gestionar mis redes',
    ctaHref: '#contacto',
    featuresTitle: 'Metodología de 4 Etapas:',
    groups: [
      {
        category: 'Estrategia',
        items: [
          'Análisis de marca y objetivos.',
          'Definición de pilares y tono de comunicación.',
        ],
      },
      {
        category: 'Planificación y diseño',
        items: [
          'Optimización de perfil.',
          'Calendario editorial mensual.',
          'Diseño de posteos, carruseles e historias.',
          'Textos y llamados a la acción.',
        ],
      },
      {
        category: 'Contenido audiovisual',
        items: [
          'Ideas y guiones para Reels.',
          'Edición de videos.',
          'Guía para grabar contenido.',
        ],
      },
      {
        category: 'Seguimiento',
        items: [
          'Reunión mensual.',
          'Organización de contenidos.',
          'Acompañamiento durante el proceso.',
        ],
      },
    ],
  },
];

// ==========================================
// 4. DATOS DE SOMOS MON (PÁGINA 3 DEL PDF)
// ==========================================
const aboutData = {
  eyebrow: 'FILOSOFÍA DE TRABAJO',
  title: 'somos mon',
  subtitle: 'Ideas, estrategia y diseño.',
  paragraphs: [
    'Un estudio de comunicación y diseño formado por mujeres.',
    'Compartimos ideas, nos complementamos y trabajamos en equipo, aportando experiencia y creatividad a cada proyecto.',
    'Acompañamos a nuestros clientes en cada etapa, trabajando a la par para construir una marca que refleje su identidad y conecte con su público.',
  ],
  imageUrl: getCloudinaryUrl(
    'https://res.cloudinary.com/dirc7jd9e/image/upload/v1777341043/MON_COMUNICACION_24_j1tkos.jpg'
  ),
  imageAlt: 'Estudio MON Comunicación',
  stampImageUrl: '/images/logo-sn-marron.png',
};

// ==========================================
// 5. DATOS DE CONTACTO (PÁGINAS 3 Y 4 DEL PDF)
// ==========================================
const contactData = {
  eyebrow: 'INICIEMOS LA CONVERSACIÓN',
  title: 'Hablemos de tu marca',
  description:
    'Contanos qué estás buscando y qué te gustaría desarrollar. Queremos conocer tu proyecto y saber cómo podemos acompañarte.',
  directInfo: {
    email: 'moncomunica@gmail.com',
    whatsappDisplay: '+54 9 11 6736 8908',
    whatsappPhone: '5491167368908',
    instagramHandle: '@moncomunica',
    instagramUrl: 'https://www.instagram.com/moncomunica/',
  },
  submitButtonText: 'Enviar consulta',
  serviceOptions: [
    { value: 'identidad', label: 'Quiero trabajar mi identidad' },
    { value: 'contenido', label: 'Quiero crear contenido' },
    { value: 'redes', label: 'Quiero gestionar mis redes' },
  ],
  recipientEmail: 'moncomunica@gmail.com',
};

// ==========================================
// 6. DATOS DEL FOOTER (PÁGINA 4 DEL PDF - OPCIÓN B CLARO)
// ==========================================
const footerData = {
  brandName: 'moncomunica | Estudio',
  brandTagline: 'Ideas, estrategia y diseño.',
  logoSrc: '/images/logo3-marron.svg',
  contactEmail: 'moncomunica@gmail.com',
  contactWhatsApp: {
    display: '+54 9 11 6736 8908',
    phone: '5491167368908',
  },
  navLinks: [
    { label: 'Inicio', url: '#inicio' },
    { label: 'Proyectos', url: '#proyectos' },
    { label: 'Servicios', url: '#servicios' },
    { label: 'somos mon', url: '#somos-mon' },
    { label: 'Contacto', url: '#contacto' },
  ],
  socialLinks: [
    { label: 'Instagram', url: 'https://www.instagram.com/moncomunica/' },
    { label: 'Behance', url: 'https://www.behance.net/evaami206d1' },
  ],
  copyrightYear: 2026,
  copyrightText: 'MON Comunicación. Todos los derechos reservados.',
  developerText: 'Argsoft.ar',
  developerUrl: 'https://www.argsoft.ar/',
};

function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  return (
    <>
      <Header />
      <main>
        <HeroSection
          title={
            <>
              Creamos marcas <br />
              que <span className="hero__highlight">conectan</span>
            </>
          }
          description={heroData.description}
          primaryCtaText={heroData.primaryCtaText}
          primaryCtaHref={heroData.primaryCtaHref}
          secondaryCtaText={heroData.secondaryCtaText}
          secondaryCtaHref={heroData.secondaryCtaHref}
          imageSrc={heroData.imageSrc}
          badgeImageSrc={heroData.badgeImageSrc}
        />

        <PortfolioSection
          projects={portfolioProjects}
          behanceUrl="https://www.behance.net/evaami206d1"
        />

        <ServicesSection
          services={servicesData}
          onSelectService={setSelectedService}
        />

        <AboutSection
          eyebrow={aboutData.eyebrow}
          title={aboutData.title}
          subtitle={aboutData.subtitle}
          paragraphs={aboutData.paragraphs}
          imageUrl={aboutData.imageUrl}
          imageAlt={aboutData.imageAlt}
          stampImageUrl={aboutData.stampImageUrl}
        />

        <ContactSection
          eyebrow={contactData.eyebrow}
          title={contactData.title}
          description={contactData.description}
          directInfo={contactData.directInfo}
          serviceOptions={contactData.serviceOptions}
          submitButtonText={contactData.submitButtonText}
          recipientEmail={contactData.recipientEmail}
          selectedService={selectedService}
        />
      </main>

      <Footer {...footerData} />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
