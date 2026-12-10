import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ShieldCheck, History, Target, ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const FAQS = [
  {
    q: '¿Cuál es el origen y la trayectoria del Estudio Jurídico Casanegra & Asociados?',
    a: 'La firma nació en Córdoba con un enfoque especializado en áreas donde convergen el sector público y el privado —como derecho administrativo, ambiental, de la construcción y urbanístico—, ampliando su práctica hacia derecho migratorio, ciudadanías e inversiones.'
  },
  {
    q: '¿Cuál es la misión y los valores que guían el trabajo del estudio?',
    a: 'Brindar seguridad y previsibilidad jurídica a personas, empresas e inversores mediante excelencia técnica, compromiso ético y visión integral en la planificación y defensa de cada asunto.'
  },
  {
    q: '¿Cómo puedo consultar al estudio sobre un proyecto o situación legal?',
    a: 'Podés comunicarte a través de la sección de contacto o mediante el botón de WhatsApp del sitio para coordinar una consulta inicial y analizar el caso.'
  }
];

function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': 'https://estudiocasanegra.com/sobre-la-firma#aboutpage',
    name: 'Sobre Nosotros | Casanegra & Asociados',
    description:
      'Conozca la historia, misión y equipo de Estudio Jurídico Casanegra & Asociados.',
    url: 'https://estudiocasanegra.com/sobre-la-firma',
    about: {
      '@id': 'https://estudiocasanegra.com/#legalservice'
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/sobre-la-firma#faq',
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
        <title>Sobre Nosotros | Casanegra &amp; Asociados</title>
        <meta name="description" content="Conozca la historia, misión y equipo de Estudio Jurídico Casanegra & Asociados." />
        <link rel="canonical" href="https://estudiocasanegra.com/sobre-la-firma" />

        <meta property="og:title" content="Sobre Nosotros | Casanegra &amp; Asociados" />
        <meta property="og:description" content="Conozca la historia, misión y equipo de Estudio Jurídico Casanegra & Asociados." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/sobre-la-firma" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sobre Nosotros | Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Conozca la historia, misión y equipo de Estudio Jurídico Casanegra & Asociados." />
        <meta name="twitter:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />

        <script type="application/ld+json">{JSON.stringify(aboutSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="pt-40 pb-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <h1 className="mb-6 font-serif text-balance">Nuestra Firma</h1>
            <p className="text-xl opacity-90 leading-relaxed font-light">
              Tradición, excelencia jurídica y un enfoque moderno orientado a resolver los desafíos legales de hoy y de mañana.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="col-span-1 lg:col-span-2 space-y-12"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <History className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl font-serif text-primary">Nuestra Historia</h2>
                </div>
                <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                  <p>
                    Fundado con la convicción de que el ejercicio del derecho exige un nivel de especialización cada vez mayor, <strong>Estudio Jurídico Casanegra &amp; Asociados</strong> nació en Córdoba para brindar respuestas precisas a problemas jurídicos complejos.
                  </p>
                  <p>
                    A lo largo de los años, nos hemos consolidado como un referente regional en áreas críticas donde convergen el sector público y privado, como el derecho administrativo, ambiental, de la construcción y urbanístico. Nuestra expansión hacia el derecho migratorio y las inversiones internacionales responde a las necesidades globales de nuestros clientes.
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <Target className="w-8 h-8 text-secondary" />
                  <h2 className="text-3xl font-serif text-primary">Nuestra Misión</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Nuestra misión es proveer seguridad y previsibilidad jurídica a personas y corporaciones. Entendemos nuestro rol no solo como defensores ante conflictos declarados, sino como aliados estratégicos en la estructuración, planificación y viabilidad legal de sus proyectos a largo plazo.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="col-span-1"
            >
              <div className="bg-card border border-border p-8 rounded-3xl sticky top-32 shadow-sm">
                <ShieldCheck className="w-10 h-10 text-primary mb-6" />
                <h3 className="text-2xl font-serif text-primary mb-6">Valores de la Firma</h3>
                <ul className="space-y-6">
                  <li className="border-b border-border/50 pb-4">
                    <h4 className="font-semibold text-foreground mb-2">Excelencia Técnica</h4>
                    <p className="text-sm text-muted-foreground">Rigurosidad en el estudio y aplicación del derecho.</p>
                  </li>
                  <li className="border-b border-border/50 pb-4">
                    <h4 className="font-semibold text-foreground mb-2">Compromiso Ético</h4>
                    <p className="text-sm text-muted-foreground">Transparencia y honestidad en el vínculo con el cliente.</p>
                  </li>
                  <li className="pb-2">
                    <h4 className="font-semibold text-foreground mb-2">Visión Integral</h4>
                    <p className="text-sm text-muted-foreground">Abordaje multidisciplinario de cada caso.</p>
                  </li>
                </ul>
              </div>
            </motion.div>

          </div>

          {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
          <div id="preguntas-frecuentes" className="mt-16 pt-12 border-t border-border/60 max-w-4xl mx-auto scroll-mt-24">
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

export default AboutPage;