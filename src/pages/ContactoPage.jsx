import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ContactForm from '@/components/ContactForm';

const FAQS = [
  {
    q: '¿Cómo puedo coordinar una consulta jurídica con el estudio?',
    a: 'Podés enviar tu consulta a través del formulario de esta página, comunicarte por teléfono o correo electrónico, o escribirnos mediante el botón de WhatsApp indicando brevemente el tema y la urgencia del caso.'
  },
  {
    q: '¿Qué información conviene adelantar en el primer mensaje?',
    a: 'Es útil indicar el área involucrada (por ejemplo, derecho administrativo, inmobiliario, migratorio, ciudadanía, consumo, inversiones o aduanero), si existe un expediente, plazo o intimación en curso y la localidad donde se desarrolla el asunto.'
  },
  {
    q: '¿En qué horario y modalidad se gestionan las consultas?',
    a: 'La atención se organiza de lunes a viernes de 9:00 a 18:00 hs, coordinando tanto gestiones presenciales como consultas a distancia según el tipo de trámite o asesoramiento requerido.'
  }
];

function ContactoPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': 'https://estudiocasanegra.com/contacto#contactpage',
    name: 'Contacto | Casanegra & Asociados',
    description:
      'Contacte a nuestro estudio jurídico para solicitar asesoramiento en derecho administrativo, ambiental, construcción, minero y urbanístico.',
    url: 'https://estudiocasanegra.com/contacto',
    about: {
      '@id': 'https://estudiocasanegra.com/#legalservice'
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://estudiocasanegra.com/contacto#faq',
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
        <title>Contacto | Casanegra &amp; Asociados</title>
        <meta name="description" content="Contacte a nuestro estudio jurídico para solicitar asesoramiento en derecho administrativo, ambiental, construcción, minero y urbanístico." />
        <link rel="canonical" href="https://estudiocasanegra.com/contacto" />

        <meta property="og:title" content="Contacto | Casanegra &amp; Asociados" />
        <meta property="og:description" content="Contacte a nuestro estudio jurídico para solicitar asesoramiento en derecho administrativo, ambiental, construcción, minero y urbanístico." />
        <meta property="og:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />
        <meta property="og:url" content="https://estudiocasanegra.com/contacto" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Estudio Jurídico Casanegra &amp; Asociados" />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contacto | Casanegra &amp; Asociados" />
        <meta name="twitter:description" content="Contacte a nuestro estudio jurídico para solicitar asesoramiento en derecho administrativo, ambiental, construcción, minero y urbanístico." />
        <meta name="twitter:image" content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif" />

        <script type="application/ld+json">{JSON.stringify(contactSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="pt-40 pb-20 bg-muted/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="mb-6 text-primary font-serif">Contacto</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comuníquese con nuestro equipo de especialistas para coordinar una consulta sobre su proyecto o situación legal.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <Card className="bg-card border-border/50 shadow-lg rounded-2xl overflow-hidden">
                <CardContent className="p-8 md:p-10">
                  <h2 className="text-2xl font-semibold mb-8 text-primary font-serif">Formulario de Consulta</h2>
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-8"
            >
              <div className="bg-primary text-primary-foreground p-8 md:p-10 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-8 font-serif">Información de Contacto</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <MapPin className="w-6 h-6 text-secondary flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Sede Principal</h3>
                      <p className="opacity-90 leading-relaxed">Av. del Libertador 1000, Piso 8<br/>Ciudad Autónoma de Buenos Aires</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="w-6 h-6 text-secondary flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Teléfono</h3>
                      <p className="opacity-90">+54 11 4567-8900</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Mail className="w-6 h-6 text-secondary flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Email</h3>
                      <p className="opacity-90">contacto@casanegra.com.ar</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Clock className="w-6 h-6 text-secondary flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Horario de Atención</h3>
                      <p className="opacity-90 leading-relaxed">Lunes a Viernes<br/>9:00 a 18:00 hs</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden h-64 shadow-lg border border-border/50">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-58.3816%2C-34.6037%2C-58.3716%2C-34.5937&layer=mapnik&marker=-34.5987,-58.3766"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Ubicación del Estudio"
                />
              </div>
            </motion.div>
          </div>

          {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
          <div id="preguntas-frecuentes" className="mt-16 pt-12 border-t border-border/50 max-w-4xl mx-auto scroll-mt-24">
            <h2 className="text-3xl font-serif text-primary text-center mb-8">
              Preguntas Frecuentes
            </h2>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-card border border-border/70 rounded-2xl p-5 transition-all"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium text-foreground text-base">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-primary shrink-0 transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-muted-foreground leading-relaxed font-light text-sm md:text-base">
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

export default ContactoPage;