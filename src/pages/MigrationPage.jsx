import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plane, Globe, Shield, Ticket, Briefcase, ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const FAQS = [
  {
    q: '¿Qué trámites de residencia y extranjería realizan en Argentina?',
    a: 'Asesoramos en trámites de radicación precaria, temporaria y permanente para extranjeros en Argentina, verificando requisitos documentales y normativos según cada situación migratoria.'
  },
  {
    q: '¿En qué gestiones de visas y autorizaciones de viaje brindan asistencia?',
    a: 'Acompañamos la preparación y presentación de solicitudes de visas americanas (turismo B1/B2, estudio y trabajo), permiso ETIAS para el espacio Schengen, UK Visa para el Reino Unido, autorización ESTA y estructuras legales para visas de inversor.'
  },
  {
    q: '¿Cómo se coordina una consulta migratoria desde Córdoba o a distancia?',
    a: 'Podés comunicarte a través de la sección de contacto o por WhatsApp para revisar tu situación, el tipo de residencia o visado buscado y la documentación requerida.'
  }
];

function MigrationPage() {
  const migrations = [
    { icon: Globe, title: 'Residencias Argentinas', desc: 'Trámites de radicación precaria, temporaria y permanente para extranjeros en Argentina.' },
    { icon: Ticket, title: 'Visas Americanas', desc: 'Asesoramiento integral para obtención de visas de turismo (B1/B2), estudio y trabajo para Estados Unidos.' },
    { icon: Shield, title: 'ETIAS (Europa)', desc: 'Gestión del nuevo permiso de viaje obligatorio para ingresar al espacio Schengen.' },
    { icon: Plane, title: 'UK Visa', desc: 'Asistencia en la preparación y presentación de expedientes para visados al Reino Unido.' },
    { icon: Globe, title: 'Autorización ESTA', desc: 'Tramitación del Sistema Electrónico para Autorización de Viaje a EE.UU. (países exentos de visa).' },
    { icon: Briefcase, title: 'Visas para Inversores', desc: 'Estructuración legal para la obtención de visas de inversor extranjero en distintos países.' }
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://estudiocasanegra.com/migraciones#service',
    name: 'Derecho Migratorio y Extranjería en Córdoba',
    serviceType: migrations.map((item) => item.title),
    description:
      'Servicios migratorios: Residencias Argentinas, Visas Americanas, ETIAS, UK Visa, Autorización ESTA y Visas para Inversores.',
    url: 'https://estudiocasanegra.com/migraciones',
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
    '@id': 'https://estudiocasanegra.com/migraciones#faq',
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
        <title>Derecho Migratorio | Casanegra &amp; Asociados</title>
        <meta name="description" content="Servicios migratorios: Residencias, Visas Americanas, ETIAS, UK Visa y más." />
        <link rel="canonical" href="https://estudiocasanegra.com/migraciones" />

        <meta property="og:title" content="Derecho Migratorio | Casanegra &amp; Asociados" />
        <meta property="og:description" content="Servicios migratorios: Residencias, Visas Americanas, ETIAS, UK Visa y más." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/migraciones" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Derecho Migratorio | Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Servicios migratorios: Residencias, Visas Americanas, ETIAS, UK Visa y más." />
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
            <h1 className="mb-6 text-primary font-serif">Derecho Migratorio y Extranjería</h1>
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              Soluciones globales para movilidad internacional de personas y capitales.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {migrations.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 border border-border bg-card rounded-2xl hover:shadow-lg transition-shadow"
              >
                <item.icon className="w-8 h-8 text-secondary mb-6" />
                <h3 className="text-xl font-serif text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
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

      <Footer />
    </>
  );
}

export default MigrationPage;