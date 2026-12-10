import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import CitizenshipCard from '@/components/CitizenshipCard';

const FAQS = [
  {
    q: '¿Qué gestiones abarca el servicio de Ciudadanía Italiana?',
    a: 'Acompañamos el trámite completo de reconocimiento, gestión en plataforma Fast It, inscripción en el padrón AIRE, actualización de estado civil (matrimonio o divorcio), ciudadanía para hijos menores o nietos y procesos sumarios o juicios por falta de turno.'
  },
  {
    q: '¿Qué trámites realizan en materia de Ciudadanía Española?',
    a: 'Asesoramos en inscripción de menores o mayores de 18 años, tramitación y renovación de pasaporte, ciudadanía para hijos mayores de edad en el marco de la Ley de Memoria Democrática, búsqueda de actas en España y legalización o apostillado de documentación.'
  },
  {
    q: '¿Cómo se evalúa la viabilidad de una ciudadanía antes de iniciar el trámite?',
    a: 'Realizamos un análisis preliminar de la línea genealógica y de la documentación disponible para orientar sobre el encuadre normativo y los pasos a seguir antes de avanzar con gestiones o gastos.'
  }
];

function CitizenshipPage() {
  const italianServices = [
    'Trámite completo de reconocimiento',
    'Gestión plataforma Fast It',
    'Inscripción en padrón AIRE',
    'Actualización de estado civil (Matrimonio/Divorcio)',
    'Ciudadanía directa para hijos menores',
    'Ciudadanía para nietos',
    'Procesos sumarios y juicios por falta de turno'
  ];

  const spanishServices = [
    'Inscripción de menores de edad',
    'Inscripción para mayores de 18 años',
    'Tramitación y renovación de pasaporte',
    'Ciudadanía para hijos mayores de edad (Ley de Memoria Democrática)',
    'Búsqueda de actas en España',
    'Legalización y apostillado de documentación'
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://estudiocasanegra.com/ciudadania-europea#service',
    name: 'Gestión de Ciudadanías Italiana y Española en Córdoba',
    serviceType: [...italianServices, ...spanishServices],
    description: 'Gestión integral de ciudadanías italiana y española.',
    url: 'https://estudiocasanegra.com/ciudadania-europea',
    provider: {
      '@id': 'https://estudiocasanegra.com/#legalservice'
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Provincia de Córdoba, Argentina'
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/ciudadania-europea#faq',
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
        <title>Ciudadanía Europea | Casanegra &amp; Asociados</title>
        <meta name="description" content="Gestión integral de ciudadanías italiana y española." />
        <link rel="canonical" href="https://estudiocasanegra.com/ciudadania-europea" />

        <meta property="og:title" content="Ciudadanía Europea | Casanegra &amp; Asociados" />
        <meta property="og:description" content="Gestión integral de ciudadanías italiana y española." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/ciudadania-europea" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ciudadanía Europea | Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Gestión integral de ciudadanías italiana y española." />
        <meta name="twitter:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />

        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="pt-40 pb-20 bg-muted/40">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-center mx-auto"
          >
            <h1 className="mb-6 text-primary font-serif">Gestión de Ciudadanías</h1>
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              Acompañamiento especializado en el reconocimiento de su nacionalidad europea, simplificando trámites burocráticos y consulares.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <CitizenshipCard 
              title="Ciudadanía Italiana" 
              items={italianServices}
              image="https://images.unsplash.com/photo-1529154036614-a60975f5c760?q=80&w=1200&auto=format&fit=crop"
              delay={0.1}
            />
            <CitizenshipCard 
              title="Ciudadanía Española" 
              items={spanishServices}
              image="https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=1200&auto=format&fit=crop"
              delay={0.3}
            />
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center max-w-3xl mx-auto p-10 bg-card rounded-3xl border border-border shadow-sm"
          >
            <h3 className="text-2xl font-serif text-primary mb-4">¿Dudas sobre su elegibilidad?</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">Nuestro equipo realiza un análisis preliminar de su árbol genealógico y documentación existente para determinar la viabilidad de su trámite antes de incurrir en gastos innecesarios.</p>
            <a href="/contacto" className="btn-primary inline-flex items-center">Consultar Viabilidad</a>
          </motion.div>

          {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
          <div id="preguntas-frecuentes" className="mt-16 pt-12 border-t border-border/50 max-w-4xl mx-auto scroll-mt-24">
            <h2 className="text-3xl font-serif text-primary text-center mb-8">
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
        </div>
      </section>

      <Footer />
    </>
  );
}

export default CitizenshipPage;