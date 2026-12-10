import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2, Leaf, Handshake, Map, ShoppingBag, Globe2, Landmark, TrendingUp,
  ArrowRight, Users, Wallet, Briefcase, Scale, Ship, Home, ChevronDown
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import PracticeAreaCard from '@/components/PracticeAreaCard.jsx';

const HERO_BG_IMAGE =
  'https://res.cloudinary.com/crwsvgt8/image/upload/v1796924806/Ca%C3%B1%C3%B3n_urbano_de_rascacielos_de_cristal.png';

const FAQS = [
  {
    q: '¿Qué servicios ofrece el Estudio Jurídico Casanegra & Asociados en Córdoba?',
    a: 'Brindamos asesoramiento y representación jurídica en Córdoba en áreas como Derecho Administrativo, Ambiental, Urbanístico, Inmobiliario, Societario, Tributario, Concursal, Penal, Aduanero, del Consumo, Lealtad Comercial, Cobranzas, Ciudadanías, Migraciones y Ciudadanía por Inversión.'
  },
  {
    q: '¿En qué consiste el asesoramiento sobre Ciudadanía Argentina por Inversión?',
    a: 'Orientamos a solicitantes sobre el régimen previsto para la ciudadanía argentina mediante inversión, sus modalidades y criterios de evaluación de identidad, origen de fondos, antecedentes y documentación ante los organismos competentes.'
  },
  {
    q: '¿Cómo coordinar una consulta inicial con el estudio?',
    a: 'Podés comunicarte a través de la sección de contacto o mediante el botón de WhatsApp del sitio para realizar una primera consulta y orientar tu caso.'
  }
];

function HomePage() {
  const areas = [
    {
      icon: Building2,
      title: 'Derecho Administrativo',
      link: '/areas#derecho-administrativo',
      color: '#1e3a8a',
      iconBg: 'bg-blue-950/10',
      iconText: 'text-blue-900',
      hoverBg: 'group-hover:bg-blue-900',
      borderAccent: 'border-blue-900/25',
    },
    {
      icon: Leaf,
      title: 'Derecho Ambiental',
      link: '/areas#derecho-ambiental',
      color: '#15803d',
      iconBg: 'bg-emerald-950/10',
      iconText: 'text-emerald-800',
      hoverBg: 'group-hover:bg-emerald-800',
      borderAccent: 'border-emerald-800/25',
    },
    {
      icon: Users,
      title: 'Derecho Societario',
      link: '/areas#derecho-societario',
      color: '#1d4ed8',
      iconBg: 'bg-blue-950/10',
      iconText: 'text-blue-700',
      hoverBg: 'group-hover:bg-blue-700',
      borderAccent: 'border-blue-700/25',
    },
    {
      icon: TrendingUp,
      title: 'Derecho del Inversor',
      link: '/areas#derecho-del-inversor',
      color: '#a16207',
      iconBg: 'bg-yellow-950/10',
      iconText: 'text-yellow-800',
      hoverBg: 'group-hover:bg-yellow-800',
      borderAccent: 'border-yellow-800/25',
    },
    {
      icon: Map,
      title: 'Derecho Urbanístico',
      link: '/areas#derecho-urbanistico',
      color: '#3730a3',
      iconBg: 'bg-indigo-950/10',
      iconText: 'text-indigo-800',
      hoverBg: 'group-hover:bg-indigo-800',
      borderAccent: 'border-indigo-800/25',
    },
    {
      icon: Home,
      title: 'Derecho Inmobiliario',
      link: '/derecho-inmobiliario',
      color: '#9a3412',
      iconBg: 'bg-orange-950/10',
      iconText: 'text-orange-800',
      hoverBg: 'group-hover:bg-orange-800',
      borderAccent: 'border-orange-800/25',
    },
    {
      icon: Globe2,
      title: 'Migraciones',
      link: '/ciudadanias-migratorio#derecho-migratorio',
      color: '#0369a1',
      iconBg: 'bg-sky-950/10',
      iconText: 'text-sky-800',
      hoverBg: 'group-hover:bg-sky-800',
      borderAccent: 'border-sky-800/25',
    },
    {
      icon: Landmark,
      title: 'Ciudadanías',
      link: '/ciudadanias-migratorio#ciudadanias-extranjeras',
      color: '#0369a1',
      iconBg: 'bg-sky-950/10',
      iconText: 'text-sky-800',
      hoverBg: 'group-hover:bg-sky-800',
      borderAccent: 'border-sky-800/25',
    },
    {
      icon: Wallet,
      title: 'Cobranzas',
      link: '/areas#cobranzas',
      color: '#0f766e',
      iconBg: 'bg-teal-950/10',
      iconText: 'text-teal-800',
      hoverBg: 'group-hover:bg-teal-800',
      borderAccent: 'border-teal-800/25',
    },
    {
      icon: Briefcase,
      title: 'Derecho Concursal',
      link: '/areas#derecho-concursal',
      color: '#334155',
      iconBg: 'bg-slate-900/10',
      iconText: 'text-slate-700',
      hoverBg: 'group-hover:bg-slate-700',
      borderAccent: 'border-slate-700/25',
    },
    {
      icon: Scale,
      title: 'Derecho Penal',
      link: '/areas#derecho-penal',
      color: '#881337',
      iconBg: 'bg-rose-950/10',
      iconText: 'text-rose-900',
      hoverBg: 'group-hover:bg-rose-900',
      borderAccent: 'border-rose-900/25',
    },
    {
      icon: Ship,
      title: 'Derecho Aduanero',
      link: '/areas#derecho-aduanero',
      color: '#1e40af',
      iconBg: 'bg-blue-950/10',
      iconText: 'text-blue-800',
      hoverBg: 'group-hover:bg-blue-800',
      borderAccent: 'border-blue-800/25',
    },
    {
      icon: ShoppingBag,
      title: 'Derecho del Consumo',
      link: '/areas#derecho-del-consumo',
      color: '#be123c',
      iconBg: 'bg-rose-950/10',
      iconText: 'text-rose-700',
      hoverBg: 'group-hover:bg-rose-700',
      borderAccent: 'border-rose-700/25',
    },
    {
      icon: Handshake,
      title: 'Lealtad Comercial',
      link: '/areas#lealtad-comercial',
      color: '#4d7c0f',
      iconBg: 'bg-lime-950/10',
      iconText: 'text-lime-800',
      hoverBg: 'group-hover:bg-lime-800',
      borderAccent: 'border-lime-800/25',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/#faq',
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
        <title>Abogados en Córdoba | Estudio Jurídico Casanegra</title>
        <meta name="description" content="Abogados en Córdoba: asesoramiento jurídico en derecho administrativo, ambiental, urbanístico, inmobiliario, migratorio, ciudadanía por inversión y derecho del inversor." />
        <link rel="canonical" href="https://estudiocasanegra.com/" />
        
        <meta property="og:title" content="Abogados en Córdoba | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:description" content="Abogados en Córdoba: asesoramiento jurídico en derecho administrativo, ambiental, urbanístico, inmobiliario, migratorio, ciudadanía por inversión y derecho del inversor." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Abogados en Córdoba | Estudio Jurídico Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Abogados en Córdoba: asesoramiento jurídico en derecho administrativo, ambiental, urbanístico, inmobiliario, migratorio, ciudadanía por inversión y derecho del inversor." />
        <meta name="twitter:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />

        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <main>
        <section className="pt-32 md:pt-40 pb-20 bg-muted relative overflow-hidden">
          <div
            aria-hidden="true"
            style={{ backgroundImage: `url("${HERO_BG_IMAGE}")` }}
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-65 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1] bg-gradient-to-b from-background/55 via-muted/45 to-muted/80 pointer-events-none"
          />

          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="inline-block py-1.5 px-5 rounded-full bg-secondary/20 text-primary font-medium text-xs md:text-sm tracking-[0.2em] uppercase mb-6 border border-border/60">
                Firma Legal Especializada
              </span>
              <h1 className="text-primary font-serif mx-auto max-w-4xl leading-tight">
                ESTUDIO JURÍDICO<br />CASANEGRA &amp; ASOCIADOS
              </h1>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-20">
              {areas.map((area, index) => (
                <PracticeAreaCard
                  key={index}
                  icon={area.icon}
                  title={area.title}
                  linkTo={area.link}
                  color={area.color}
                  iconBg={area.iconBg}
                  iconText={area.iconText}
                  hoverBg={area.hoverBg}
                  borderAccent={area.borderAccent}
                  delay={index * 0.1}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link to="/areas" className="btn-outline">
                Ver todas las áreas de práctica
              </Link>
            </div>
            <section className="mt-20">
              <div className="max-w-6xl mx-auto">
                <div className="relative overflow-hidden rounded-2xl bg-card p-8 md:p-12 shadow-sm border border-border/50">
                  
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
                    <div>
                      <span className="inline-block text-xs md:text-sm tracking-[0.2em] uppercase text-white/70 font-medium mb-4">
                        Servicio especializado
                      </span>

                      <h2 className="font-serif text-white mb-4">
                        Ciudadanía Argentina por Inversión
                      </h2>

                      <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-3xl font-light">
                        Asesoramiento jurídico especializado para quienes buscan acceder a la ciudadanía argentina mediante inversión.
                      </p>
                    </div>

                    <div>
                      <Link
                        to="/ciudadania-argentina-por-inversion"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-primary-foreground font-medium hover:bg-white/90 transition-colors whitespace-nowrap"
                      >
                        Conocer más
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            </section>
          </div>
        </section>

        <section className="py-24 bg-card relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-primary/10" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-muted rounded-full blur-3xl translate-y-1/2 translate-x-1/4 pointer-events-none opacity-50" />
          
          <div className="container-custom relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                className="w-16 h-16 rounded-full bg-card mx-auto mb-8 flex items-center justify-center border border-border shadow-sm"
              >
                <div className="w-8 h-8 border-2 border-primary rounded-full" />
              </motion.div>
              
              <h2 className="font-serif mb-8 text-primary text-balance">
                Compromiso con la Excelencia y la Sustentabilidad
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-10 font-light">
                Entendemos que el derecho moderno requiere soluciones que no solo resuelvan conflictos actuales, sino que anticipen desafíos futuros, promoviendo el desarrollo equilibrado y la seguridad jurídica a largo plazo. Brindamos asesoramiento legal estratégico con una visión integral, protegiendo sus intereses en un entorno normativo en constante evolución.
              </p>
              <Link to="/nosotros" className="inline-flex items-center uppercase tracking-widest text-sm font-medium text-primary hover:text-primary/70 transition-colors">
                Conozca a nuestro equipo <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
        <section id="preguntas-frecuentes" className="py-20 bg-muted/40 border-t border-border/50 scroll-mt-24">
          <div className="container-custom max-w-4xl">
            <h2 className="font-serif text-3xl text-primary text-center mb-10">
              Preguntas Frecuentes
            </h2>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-card border border-border/60 rounded-2xl p-6 transition-all"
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

export default HomePage;