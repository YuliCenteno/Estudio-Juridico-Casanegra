import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  FileText,
  Users,
  AlertCircle,
  FileSignature,
  Scale,
  Gavel,
  Building2,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServiceCard from '@/components/ServiceCard';

function ServicesPage() {
  const services = [
    {
      icon: MessageSquare,
      title: 'Consultas',
      description: 'Asesoramiento legal preventivo y resolutivo. Evaluamos escenarios, identificamos riesgos y diseñamos estrategias viables adaptadas a los objetivos de su organización.'
    },
    {
      icon: FileText,
      title: 'Dictámenes',
      description: 'Emisión de opiniones jurídicas fundadas sobre situaciones normativas complejas. Análisis profundo para el respaldo de decisiones corporativas o institucionales.'
    },
    {
      icon: Users,
      title: 'Mediaciones',
      description: 'Gestión y resolución alternativa de conflictos. Buscamos acuerdos favorables que eviten el desgaste, los costos y los tiempos asociados a los litigios judiciales prolongados.'
    },
    {
      icon: AlertCircle,
      title: 'Reclamos',
      description: 'Defensa activa de sus intereses ante organismos estatales o empresas privadas. Interposición de reclamos administrativos, civiles y comerciales.'
    },
    {
      icon: FileSignature,
      title: 'Recursos Administrativos',
      description: 'Impugnación de actos de la Administración Pública. Agotamiento de la vía administrativa mediante recursos de reconsideración, jerárquicos y de alzada.'
    },
    {
      icon: Scale,
      title: 'Acciones Judiciales',
      description: 'Patrocinio y representación legal especializada ante tribunales provinciales y federales, impulsando demandas, amparos y medidas cautelares.'
    },
    {
      icon: Gavel,
      title: 'Recursos Judiciales',
      description: 'Protección de sus derechos en instancias superiores. Interposición y seguimiento de apelaciones, recursos de casación, inconstitucionalidad y queja.'
    },
    {
      icon: Building2,
      title: 'Corresponsalías en Córdoba',
      description: 'Asistencia procesal y diligenciamiento integral en la provincia de Córdoba para estudios jurídicos de otras jurisdicciones. Audiencias, oficios, cédulas, seguimiento de expedientes y gestiones administrativas.'
    }
  ];

  const corresponsaliaItems = [
    'Diligenciamiento de cédulas, oficios, mandamientos y exhortos en tribunales provinciales y federales de Córdoba.',
    'Asistencia y representación en audiencias, mediaciones y vistas de causa.',
    'Presentación de escritos, procuración y seguimiento periódico de expedientes judiciales.',
    'Gestiones y trámites ante organismos públicos, registros y reparticiones administrativas locales.'
  ];

  return (
    <>
      <Helmet>
        <title>Servicios Jurídicos y Corresponsalía en Córdoba | Estudio Jurídico Casanegra</title>
        <meta name="description" content="Asesoramiento jurídico preventivo, representación y servicio de corresponsalía en Córdoba para estudios jurídicos: consultas, dictámenes, mediaciones, reclamos, recursos y acciones judiciales." />
        <link rel="canonical" href="https://estudiocasanegra.com/services" />
        <meta property="og:title" content="Servicios Jurídicos y Corresponsalía en Córdoba | Estudio Jurídico Casanegra" />
        <meta property="og:description" content="Asesoramiento jurídico preventivo, representación y servicio de corresponsalía en Córdoba para estudios jurídicos: consultas, dictámenes, mediaciones, reclamos, recursos y acciones judiciales." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1558052643-9a9e9ea8e50a?q=80&w=2000&auto=format&fit=crop" />
        <meta property="og:url" content="https://estudiocasanegra.com/services" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra & Asociados" />
        <meta property="og:locale" content="es_AR" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Servicios Jurídicos y Corresponsalía en Córdoba | Estudio Jurídico Casanegra" />
        <meta name="twitter:description" content="Asesoramiento jurídico preventivo, representación y servicio de corresponsalía en Córdoba para estudios jurídicos: consultas, dictámenes, mediaciones, reclamos, recursos y acciones judiciales." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1558052643-9a9e9ea8e50a?q=80&w=2000&auto=format&fit=crop" />
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="pt-40 pb-20 bg-muted/40 border-b border-border/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl text-center mx-auto"
          >
            <h1 className="mb-6 text-primary font-serif">Servicios Jurídicos</h1>
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              Un abordaje integral para cada necesidad legal, desde la prevención hasta la representación judicial.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Bloque dedicado de Corresponsalía en Córdoba */}
          <motion.div
            id="corresponsalia"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-32 mt-20 rounded-3xl bg-card border border-border/60 p-8 md:p-12 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
              <div>
                <span className="inline-block py-1 px-4 rounded-full bg-secondary/15 text-primary font-medium text-xs tracking-widest uppercase mb-4 border border-border/60">
                  Para estudios jurídicos
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">
                  Servicio de Corresponsalía en Córdoba
                </h2>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light mb-8">
                  Actuamos como estudio corresponsal en la provincia de Córdoba para colegas y firmas legales de otras jurisdicciones que requieran atención ágil, seguimiento constante y respaldo profesional en sus causas y trámites locales.
                </p>

                <Link
                  to="/contacto"
                  className="inline-flex items-center px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                >
                  Solicitar corresponsalía en Córdoba
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>

              <div className="bg-muted/40 border border-border/50 rounded-2xl p-6 md:p-8">
                <h3 className="font-serif text-xl text-foreground mb-5">
                  Alcance de las gestiones
                </h3>
                <ul className="space-y-4">
                  {corresponsaliaItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base text-muted-foreground leading-relaxed font-light">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ServicesPage;