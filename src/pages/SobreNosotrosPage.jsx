import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const FAQS = [
  {
    q: '¿En qué áreas técnicas se enfoca la práctica desarrollada en esta sección?',
    a: 'El enfoque destaca el asesoramiento en Derecho Ambiental (evaluaciones de impacto, pasivos ambientales y litigios), Derecho Urbanístico (zonificación, ordenamiento territorial y permisos de obra) y Derecho Minero (concesiones, servidumbres y contratos mineros), articulado con la práctica general del estudio.'
  },
  {
    q: '¿Cuál es el enfoque del estudio frente a proyectos de inversión y desarrollo territorial?',
    a: 'Buscamos brindar seguridad jurídica combinando el análisis normativo con el impacto real en el territorio y el cumplimiento regulatorio, promoviendo estrategias preventivas y soluciones sostenibles.'
  },
  {
    q: '¿Cómo iniciar una consulta sobre un proyecto ambiental, urbanístico o minero?',
    a: 'Podés comunicarte a través de la sección de contacto o por WhatsApp para exponer el alcance del proyecto o controversia y coordinar una revisión preliminar.'
  }
];

function SobreNosotrosPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://estudiocasanegra.com/sobre-nosotros#aboutpage',
    name: 'Sobre Nosotros | Estudio Jurídico Casanegra & Asociados',
    description:
      'Conozca nuestra historia, misión y el equipo de expertos en derecho ambiental, urbanístico y minero.',
    url: 'https://estudiocasanegra.com/sobre-nosotros',
    about: {
      '@id': 'https://estudiocasanegra.com/#legalservice'
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/sobre-nosotros#faq',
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
        <title>Sobre Nosotros | Estudio Jurídico Casanegra &amp; Asociados</title>
        <meta name="description" content="Conozca nuestra historia, misión y el equipo de expertos en derecho ambiental, urbanístico y minero." />
        <link rel="canonical" href="https://estudiocasanegra.com/sobre-nosotros" />

        <meta property="og:title" content="Sobre Nosotros | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:description" content="Conozca nuestra historia, misión y el equipo de expertos en derecho ambiental, urbanístico y minero." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/sobre-nosotros" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sobre Nosotros | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Conozca nuestra historia, misión y el equipo de expertos en derecho ambiental, urbanístico y minero." />
        <meta name="twitter:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />

        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="pt-40 pb-20 bg-primary text-primary-foreground">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="mb-6">Nuestra Firma</h1>
            <p className="text-xl opacity-90 leading-relaxed font-light">
              Forjando el camino hacia un desarrollo sostenible a través de la excelencia jurídica y el compromiso ético.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-12 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-8 space-y-8 text-lg text-muted-foreground leading-relaxed"
            >
              <h2 className="text-primary font-serif mb-6">Historia y Trayectoria</h2>
              <p>
                Fundado con la visión de proveer asesoramiento legal altamente especializado, nuestro estudio nació como respuesta a la creciente complejidad de las regulaciones ambientales y territoriales. Desde nuestros inicios, hemos acompañado a empresas líderes en la estructuración legal de proyectos de gran envergadura.
              </p>
              <p>
                Nuestra práctica se distingue por una profunda comprensión técnica de las industrias extractivas, energéticas y de desarrollo inmobiliario. No nos limitamos a la interpretación de la norma; analizamos el impacto real en el territorio y en las comunidades, ofreciendo estrategias preventivas y soluciones innovadoras.
              </p>
              
              <h2 className="text-primary font-serif mt-12 mb-6">Misión y Visión</h2>
              <p>
                <strong>Nuestra Misión:</strong> Brindar seguridad jurídica a proyectos de inversión mediante un asesoramiento integral que armonice el desarrollo económico con la protección ambiental y el cumplimiento normativo.
              </p>
              <p>
                <strong>Nuestra Visión:</strong> Ser reconocidos como la firma legal de referencia en América Latina para asuntos complejos de derecho ambiental, minero y urbanístico, destacando por nuestra integridad, innovación y resultados.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-4"
            >
              <div className="bg-muted/50 p-8 rounded-2xl border border-border/50 sticky top-32">
                <h3 className="text-xl font-semibold text-primary mb-6">Especialización Técnica</h3>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex flex-col">
                    <span className="font-semibold text-foreground">Derecho Ambiental</span>
                    <span className="text-sm">Evaluaciones de impacto, pasivos ambientales, litigios.</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="font-semibold text-foreground">Derecho Urbanístico</span>
                    <span className="text-sm">Zonificación, ordenamiento territorial, permisos de obra.</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="font-semibold text-foreground">Derecho Minero</span>
                    <span className="text-sm">Concesiones, servidumbres, contratos mineros.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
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

export default SobreNosotrosPage;