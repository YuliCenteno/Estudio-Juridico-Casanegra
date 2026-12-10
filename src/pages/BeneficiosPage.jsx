import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { UserCheck, Clock, Shield, Award, TrendingUp, ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BenefitCard from '@/components/BenefitCard';

const FAQS = [
  {
    q: '¿Cómo es la modalidad de atención y seguimiento de los casos en el estudio?',
    a: 'Brindamos atención personalizada adaptada a cada asunto, manteniendo comunicación y seguimiento constante en las distintas etapas del trámite o proceso judicial/administrativo para que el cliente conozca el estado de su caso.'
  },
  {
    q: '¿Cómo se resguarda la confidencialidad de la información compartida?',
    a: 'Toda la información, documentación y antecedentes aportados por clientes o consultantes se tratan bajo estrictos criterios de reserva y confidencialidad profesional.'
  },
  {
    q: '¿Cómo puedo consultar si mi caso encuadra en los servicios del estudio?',
    a: 'Podés enviar un mensaje desde la sección de contacto o por WhatsApp indicando el tema, los plazos involucrados y la documentación disponible para evaluar cómo podemos asistirte.'
  }
];

function BeneficiosPage() {
  const benefits = [
    {
      icon: UserCheck,
      title: 'Atención Personalizada',
      description: 'Cada cliente recibe un trato único y adaptado a sus necesidades específicas. Nos tomamos el tiempo para entender su situación y ofrecer soluciones a medida.'
    },
    {
      icon: Clock,
      title: 'Respuesta Rápida',
      description: 'Entendemos la urgencia de los asuntos legales. Nos comprometemos a responder sus consultas en el menor tiempo posible y actuar con celeridad en cada caso.'
    },
    {
      icon: Shield,
      title: 'Confidencialidad',
      description: 'Su información está protegida bajo estrictos protocolos de confidencialidad. La privacidad de nuestros clientes es una prioridad absoluta en nuestro estudio.'
    },
    {
      icon: Award,
      title: 'Asesoramiento Profesional',
      description: 'Contamos con un equipo de abogados especializados con amplia experiencia en diversas áreas del derecho, garantizando asesoramiento de la más alta calidad.'
    },
    {
      icon: TrendingUp,
      title: 'Seguimiento Constante',
      description: 'Mantenemos comunicación permanente durante todo el proceso legal. Usted estará informado en cada etapa y podrá consultar el estado de su caso en cualquier momento.'
    }
  ];

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://estudiocasanegra.com/beneficios#webpage',
    name: 'Beneficios | Estudio Jurídico Casanegra & Asociados',
    description:
      'Descubra los beneficios de trabajar con Estudio Jurídico Casanegra & Asociados: atención personalizada, respuesta rápida, confidencialidad absoluta y seguimiento constante.',
    url: 'https://estudiocasanegra.com/beneficios',
    about: {
      '@id': 'https://estudiocasanegra.com/#legalservice'
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/beneficios#faq',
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
        <title>Beneficios | Estudio Jurídico Casanegra &amp; Asociados</title>
        <meta name="description" content="Descubra los beneficios de trabajar con Estudio Jurídico Casanegra & Asociados: atención personalizada, respuesta rápida, confidencialidad absoluta y seguimiento constante." />
        <link rel="canonical" href="https://estudiocasanegra.com/beneficios" />

        <meta property="og:title" content="Beneficios | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:description" content="Descubra los beneficios de trabajar con Estudio Jurídico Casanegra & Asociados: atención personalizada, respuesta rápida, confidencialidad absoluta y seguimiento constante." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/beneficios" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Beneficios | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Descubra los beneficios de trabajar con Estudio Jurídico Casanegra & Asociados: atención personalizada, respuesta rápida, confidencialidad absoluta y seguimiento constante." />
        <meta name="twitter:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />

        <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="mb-6 text-foreground">Por qué elegirnos</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Ventajas de confiar su caso a nuestro estudio jurídico
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-12">
            {benefits.map((benefit, index) => (
              <BenefitCard
                key={index}
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-muted">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-foreground">Compromiso con la excelencia</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  En Estudio Jurídico Casanegra &amp; Asociados, no solo brindamos servicios legales, sino que construimos relaciones de confianza con nuestros clientes. Cada caso es tratado con la máxima dedicación y profesionalismo.
                </p>
                <p>
                  Nuestro objetivo es superar sus expectativas, ofreciendo no solo soluciones legales efectivas, sino también tranquilidad y seguridad durante todo el proceso.
                </p>
                <p>
                  La satisfacción de nuestros clientes y los resultados obtenidos son el mejor testimonio de nuestro compromiso con la excelencia.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85"
                  alt="Profesionales trabajando en soluciones legales"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
      <section id="preguntas-frecuentes" className="section-spacing bg-background border-t border-border/50 scroll-mt-24">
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

export default BeneficiosPage;