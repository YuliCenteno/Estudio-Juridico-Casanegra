import React from 'react';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Download, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';

const articleUrl =
  'https://estudiocasanegra.com/articulos/lucro-cesante-expropiaciones';
const pdfUrl =
  'https://drive.google.com/file/d/1EifypGDzq2e2SYsFbYlI_XWW5eDaq7Cd/view?usp=sharing';
const articleTitle = 'El lucro cesante en las expropiaciones';
const articleDescription =
  'Análisis de Francisco José Casanegra sobre la incorporación del lucro cesante en las expropiaciones del Estado Nacional, el tope del 30% sobre el daño emergente y la situación en Córdoba bajo la Ley 6394.';

const FAQS = [
  {
    q: '¿Qué cambia con la incorporación del lucro cesante en las expropiaciones del Estado Nacional?',
    a: 'A diferencia del criterio anterior del artículo 10 de la Ley 21.499 que excluía el lucro cesante, la reforma permite reclamar la ganancia neta dejada de percibir a causa de la expropiación, siempre que se acredite con pruebas concretas, exista nexo causal directo y no implique doble cobro.'
  },
  {
    q: '¿Cómo funciona el tope del 30% sobre el daño emergente?',
    a: 'Se fija como regla general un límite del 30% del daño emergente, debiendo probarse igualmente el perjuicio aun por debajo de ese umbral; si se demuestra con claridad una pérdida mayor, puede percibirse por encima de ese tope.'
  },
  {
    q: '¿Qué ocurre en Córdoba si la expropiación es provincial o nacional?',
    a: 'Si expropia el Estado Nacional rige el régimen nacional, mientras que si expropia la Provincia de Córdoba para una obra propia continúa aplicándose la Ley 6394, cuyo artículo 12 excluye el lucro cesante.'
  }
];

function LucroCesanteExpropiacionesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    headline: articleTitle,
    description: articleDescription,
    datePublished: '2026-11-27',
    author: {
      '@type': 'Person',
      '@id': 'https://estudiocasanegra.com/#francisco-casanegra',
      name: 'Francisco José Casanegra'
    },
    publisher: {
      '@type': 'LegalService',
      '@id': 'https://estudiocasanegra.com/#legalservice',
      name: 'Estudio Jurídico Casanegra & Asociados'
    },
    mainEntityOfPage: articleUrl,
    citation: pdfUrl
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${articleUrl}#faq`,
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
        <title>{articleTitle} | Estudio Casanegra</title>
        <meta name="description" content={articleDescription} />
        <link rel="canonical" href={articleUrl} />
        <meta property="og:title" content={articleTitle} />
        <meta property="og:description" content={articleDescription} />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif"
        />
        <meta property="og:url" content={articleUrl} />
        <meta property="og:type" content="article" />
        <meta
          property="og:site_name"
          content="Estudio Jurídico Casanegra &amp; Asociados"
        />
        <meta property="article:published_time" content="2026-11-27" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={articleTitle} />
        <meta name="twitter:description" content={articleDescription} />
        <meta
          name="twitter:image"
          content="https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif"
        />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <main className="min-h-screen bg-card">
        <section className="pt-32 md:pt-40 pb-14 bg-muted">
          <div className="container-custom max-w-5xl">
            <Link
              to="/articulos"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a artículos
            </Link>

            <p className="text-sm uppercase tracking-[0.15em] text-muted-foreground mb-4">
              Derecho administrativo · Expropiaciones · Derecho inmobiliario
            </p>

            <h1 className="text-primary font-serif text-3xl md:text-5xl mb-6">
              {articleTitle}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">
              Columna de análisis de Francisco José Casanegra publicada en Hoy Día Córdoba sobre la incorporación del lucro cesante en las expropiaciones del Estado Nacional, el tope del 30% y el régimen provincial en Córdoba.
            </p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mt-6">
              <span>
                <strong className="text-primary">Autor:</strong> Francisco José Casanegra
              </span>
              <span>
                <strong className="text-primary">Medio:</strong> Hoy Día Córdoba
              </span>
              <span>
                <strong className="text-primary">Fecha:</strong> 27 de noviembre de 2026
              </span>
              <span>
                <strong className="text-primary">Matrícula:</strong> MP 1-32048
              </span>
            </div>
          </div>
        </section>

        <article className="py-12 md:py-16">
          <div className="container-custom max-w-4xl">
            <div className="space-y-8 text-foreground leading-relaxed text-base md:text-lg">
              <section>
                <h2 className="font-serif text-primary text-2xl md:text-3xl mb-4">
                  El análisis
                </h2>
                <div className="space-y-4">
                  <p>
                    La Ley de Inviolabilidad de la Propiedad Privada, recientemente sancionada por el Congreso, incorpora el lucro cesante como parte de la indemnización en las expropiaciones que realiza el Estado Nacional.
                  </p>
                  <p>
                    El lucro cesante es la ganancia que el propietario deja de percibir a causa de la expropiación. Hasta ahora, el artículo 10 de la Ley 21.499 excluía expresamente esa ganancia de la indemnización: solo se pagaba el valor objetivo del bien. La regla se aplicaba incluso cuando el propietario podía demostrar cuánto dinero habría ganado. Con la reforma, esa pérdida podrá reclamarse, siempre que se pruebe.
                  </p>
                  <p>
                    Pensemos en un productor al que le expropian un campo para construir una nueva ruta. Además de recibir el valor del terreno, puede perder las ganancias de contratos que ya tenía firmados y que, por la expropiación, no podrá cumplir. Lo que puede reclamar es la ganancia neta de esos contratos, es decir, lo que habría obtenido después de descontar los gastos necesarios para cumplirlos.
                  </p>
                  <p>
                    El propietario deberá demostrar, con pruebas concretas: cuánto dejó de ganar, y que esa pérdida fue una consecuencia directa e inmediata de la expropiación. Los contratos y los registros contables son útiles para acreditarlo. Además, esa ganancia no se cobra dos veces: si la tasación del bien ya la incluye, o si la indemnización la cubre por otro concepto, se paga una sola vez.
                  </p>
                  <p>
                    La reforma establece como regla un tope en el pago por lucro cesante del 30% del daño emergente, es decir, de la pérdida patrimonial efectiva que causó la expropiación. El propietario deberá probar cuánto dejó de ganar aun cuando reclame por debajo de ese tope. Si demuestra con claridad que su pérdida fue mayor, podrá cobrar por encima del límite.
                  </p>
                  <p>
                    En Córdoba, la respuesta depende de quién expropia. Si lo hace la Nación, corresponde aplicar la ley nacional. Si lo hace la Provincia para una obra propia, rige la Ley 6394, cuyo artículo 12 todavía excluye el lucro cesante. Sería de gran importancia que la Legislatura de Córdoba modifique este artículo para reconocer el lucro cesante.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="font-serif text-primary text-2xl md:text-3xl mb-4">
                  Cuestiones jurídicas destacadas
                </h2>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    La incorporación del lucro cesante como parte de la indemnización en las expropiaciones del Estado Nacional, superando la exclusión del artículo 10 de la Ley 21.499.
                  </li>
                  <li>
                    La acreditación mediante pruebas concretas (contratos y registros contables) de la ganancia neta dejada de percibir, su nexo causal directo con la expropiación y la prohibición de doble cobro.
                  </li>
                  <li>
                    El tope general del 30% del daño emergente y la posibilidad de percibir una indemnización superior si se acredita con claridad una pérdida mayor.
                  </li>
                  <li>
                    La diferencia de régimen en Córdoba según expropie la Nación o la Provincia (donde continúa vigente el artículo 12 de la Ley 6394, que excluye el lucro cesante).
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-serif text-primary text-2xl md:text-3xl mb-4">
                  Alcance de esta publicación
                </h2>
                <p>
                  Esta página reproduce y sintetiza la columna de opinión publicada en Hoy Día Córdoba sobre el régimen indemnizatorio del lucro cesante en las expropiaciones y su aplicación en Córdoba. Para conocer el recorte o documento completo, consultá el archivo adjunto.
                </p>
              </section>
            </div>

            <div className="mt-12 rounded-2xl border border-border/50 bg-muted p-6 md:p-8">
              <h2 className="font-serif text-primary text-2xl mb-3">
                Publicación completa
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Consultá o descargá el recorte de “El lucro cesante en las expropiaciones”.
              </p>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Download className="w-4 h-4" />
                Abrir publicación en PDF
              </a>
            </div>

            {/* PREGUNTAS FRECUENTES (GEO / LLMO) */}
            <div id="preguntas-frecuentes" className="mt-12 pt-8 border-t border-border/50 scroll-mt-24">
              <h2 className="text-2xl font-serif text-primary mb-6">
                Preguntas Frecuentes
              </h2>

              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group bg-muted/40 border border-border/60 rounded-2xl p-5 transition-all"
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
        </article>

        <section className="pb-16">
          <div className="container-custom max-w-4xl">
            <Link
              to="/articulos"
              className="inline-flex items-center gap-2 text-primary hover:opacity-70 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a todos los artículos
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default LucroCesanteExpropiacionesPage;