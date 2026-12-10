import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import TeamMemberCard from '@/components/TeamMemberCard';

const FAQS = [
  {
    q: '¿Quiénes integran el equipo directivo del Estudio Jurídico Casanegra & Asociados?',
    a: 'La firma cuenta con Francisco Casanegra (Managing Partner, abogado por la UNC y magíster en Derecho Administrativo por la Universidad Austral, especializado en derecho administrativo, ambiental, urbanístico, construcción, derecho del inversor, contrataciones públicas y fideicomisos) y Paula Casanegra (Socia, abogada por la Universidad Empresarial Siglo 21, especializada en ciudadanía italiana, ciudadanía española, migraciones y derecho internacional).'
  },
  {
    q: '¿Dónde opera el estudio y cuáles son sus principales áreas de actuación?',
    a: 'El estudio opera desde Córdoba, Argentina, brindando asesoramiento y representación en derecho administrativo, ambiental, urbanístico, inmobiliario, del inversor, ciudadanía por inversión, ciudadanías europeas, derecho migratorio, defensa del consumidor y áreas conexas.'
  },
  {
    q: '¿Cómo contactar al estudio para evaluar un caso o consulta profesional?',
    a: 'Podés comunicarte a través de la sección de contacto del sitio o mediante el botón de WhatsApp para coordinar una consulta inicial y revisar la documentación correspondiente.'
  }
];

function NosotrosPage() {
  const teamMembers = [
    {
      name: 'Francisco Casanegra',
      title: 'Managing Partner',
      image: 'https://res.cloudinary.com/crwsvgt8/image/upload/v1793313676/Francisco_casanegra.jpg',
      summary: 'Con una sólida trayectoria en derecho administrativo, ambiental y urbanístico, lidera la estrategia del estudio brindando asesoramiento integral a empresas, inversores y organismos públicos. Su experiencia en contrataciones, fideicomisos, proyectos de inversión y litigios complejos le permite ofrecer soluciones jurídicas innovadoras y de alto valor agregado.',
      background: [
        'Abogado – Universidad Nacional de Córdoba',
        'Magíster en Derecho Administrativo – Universidad Austral',
        'Disertante y autor de publicaciones especializadas en Derecho Administrativo y Contrataciones Públicas'
      ],
      specialties: [
        'Derecho Administrativo',
        'Derecho Ambiental',
        'Derecho Urbanístico',
        'Derecho de la Construcción',
        'Derecho del Inversor',
        'Contrataciones Públicas',
        'Fideicomisos',
        'Litigios Estratégicos'
      ],
      cvUrl: 'https://drive.google.com/file/d/1DYdrfzX5ZFeyvld08AD1yF5qucy7AK-m/view?usp=sharing'
    },
    {
      name: 'Paula Casanegra',
      title: 'Socia',
      image: 'https://res.cloudinary.com/crwsvgt8/image/upload/v1793313676/Paula_casanegra.jpg',
      summary: 'Especialista en ciudadanía italiana y española, migraciones y derecho internacional, combina su experiencia profesional con una extensa trayectoria en instituciones consulares y organismos italianos, brindando un acompañamiento cercano y eficiente en procesos migratorios y de obtención de ciudadanía.',
      background: [
        'Abogada – Universidad Empresarial Siglo 21',
        'Certificación en idioma italiano – Dante Alighieri',
        'Formación complementaria en idioma inglés y gestión administrativa internacional'
      ],
      specialties: [
        'Ciudadanía Italiana',
        'Ciudadanía Española',
        'Derecho Migratorio',
        'Residencias Argentinas',
        'Trámites Consulares',
        'Gestión Documental Internacional',
        'Asesoramiento para Extranjeros',
        'Derecho Internacional Privado'
      ],
      cvUrl: 'https://drive.google.com/file/d/1okI9ZGdHcs6YcOVfhUuSEZ59-O1G_aaV/view?usp=sharing'
    }
  ];

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://estudiocasanegra.com/nosotros#aboutpage',
    name: 'Nosotros | Estudio Jurídico Casanegra & Asociados',
    description:
      'Conoce al equipo profesional del Estudio Jurídico Casanegra & Asociados. Especialistas en derecho administrativo, ambiental, migratorio y derecho del inversor en Córdoba.',
    url: 'https://estudiocasanegra.com/nosotros',
    about: {
      '@id': 'https://estudiocasanegra.com/#legalservice'
    },
    mainEntity: [
      {
        '@type': 'Person',
        '@id': 'https://estudiocasanegra.com/#francisco-casanegra',
        name: 'Francisco Casanegra',
        jobTitle: 'Managing Partner',
        worksFor: {
          '@id': 'https://estudiocasanegra.com/#legalservice'
        }
      },
      {
        '@type': 'Person',
        '@id': 'https://estudiocasanegra.com/#paula-casanegra',
        name: 'Paula Casanegra',
        jobTitle: 'Socia',
        worksFor: {
          '@id': 'https://estudiocasanegra.com/#legalservice'
        }
      }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/nosotros#faq',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  return (
    <>
      <Helmet>
        <title>Nosotros | Estudio Jurídico Casanegra &amp; Asociados</title>
        <meta name="description" content="Conoce al equipo profesional del Estudio Jurídico Casanegra & Asociados. Especialistas en derecho administrativo, ambiental, migratorio y derecho del inversor en Córdoba." />
        <link rel="canonical" href="https://estudiocasanegra.com/nosotros" />
        
        <meta property="og:title" content="Nosotros | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:description" content="Conoce al equipo profesional del Estudio Jurídico Casanegra & Asociados. Especialistas en derecho administrativo, ambiental, migratorio y derecho del inversor en Córdoba." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1558052643-9a9e9ea8e50a?q=80&w=2000&auto=format&fit=crop" />
        <meta property="og:url" content="https://estudiocasanegra.com/nosotros" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nosotros | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Conoce al equipo profesional del Estudio Jurídico Casanegra &amp; Asociados. Especialistas en derecho administrativo, ambiental, migratorio y derecho del inversor en Córdoba." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1558052643-9a9e9ea8e50a?q=80&w=2000&auto=format&fit=crop" />

        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <main>
        <section className="pt-40 pb-20 bg-muted/30">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl text-center mx-auto"
            >
              <span className="inline-block py-1 px-4 rounded-full bg-secondary/10 text-primary font-medium text-xs tracking-widest uppercase mb-6 border border-secondary/20">
                Nuestra Firma
              </span>
              <h1 className="mb-6 text-primary font-serif">NOSOTROS</h1>
              <p className="text-xl text-muted-foreground leading-relaxed font-light">
                Equipo profesional especializado en asesoramiento jurídico estratégico, comprometido con la excelencia y la defensa integral de sus intereses.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-spacing bg-background">
          <div className="container-custom">
            <div className="space-y-16 md:space-y-24">
              {teamMembers.map((member, index) => (
                <TeamMemberCard key={index} member={member} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
        <section id="preguntas-frecuentes" className="section-spacing bg-muted/30 border-t border-border/50 scroll-mt-24">
          <div className="container-custom max-w-4xl">
            <h2 className="text-3xl font-serif text-primary text-center mb-10">
              Preguntas Frecuentes
            </h2>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-card border border-border rounded-2xl p-6 transition-all"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-foreground text-base md:text-lg">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-primary shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 text-muted-foreground leading-relaxed font-light text-sm md:text-base">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default NosotrosPage;