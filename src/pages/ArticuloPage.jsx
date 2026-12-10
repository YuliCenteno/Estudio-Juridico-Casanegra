import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const ARTICLE_URL = 'https://estudiocasanegra.com/articulos/tasa-estadistica';
const ARTICLE_IMAGE =
  'https://res.cloudinary.com/crwsvgt8/image/upload/v1787164743/photo-1558052643-9a9e9ea8e50a.avif';

function ArticuloPage() {
  const faqs = [
    {
      q: '¿Por qué se cuestiona constitucionalmente el aumento de la Tasa de Estadística por decreto?',
      a: 'Porque el principio de reserva de ley en materia tributaria exige que los elementos esenciales del tributo sean fijados por ley formal del Congreso y no mediante delegaciones amplias o prórrogas por decreto sin pautas precisas, además de debatirse su proporcionalidad frente al costo real del servicio y el artículo VIII del GATT.'
    },
    {
      q: '¿Qué criterios discutieron los fallos Dass Argentina, Colgate Palmolive y Sport Icon?',
      a: 'En Dass Argentina y Colgate Palmolive se debatió la validez de la delegación del artículo 764 del Código Aduanero y de los decretos que elevaron la alícuota por encima del 0,5% (bajo la doctrina de Camaronera Patagónica), mientras que en Sport Icon se rechazó una medida cautelar por superponerse con el análisis de fondo de la constitucionalidad.'
    },
    {
      q: '¿Cuál es la vía judicial habitual para reclamar y cómo se restituyen las sumas abonadas en exceso?',
      a: 'El artículo destaca la acción declarativa de inconstitucionalidad —sin cautelares que coincidan con el fondo— para plantear la inconstitucionalidad y pedir la restitución de lo cobrado en exceso sobre el 0,5% más intereses; la devolución judicial se canaliza mediante cuenta judicial/depósito en Aduana y transferencia a la cuenta del importador, no como saldo en el Sistema Malvina.'
    }
  ];

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${ARTICLE_URL}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': ARTICLE_URL
        },
        headline:
          'Tasa de Estadística Argentina ante la reserva de ley: entre la retribución de servicios y la recaudación aduanera',
        description:
          'Análisis jurídico sobre la Tasa de Estadística Argentina ante la reserva de ley, su naturaleza tributaria, los fallos Dass Argentina y Colgate Palmolive, el GATT y los decretos 332/2019, 901/2021 y 1140/2024.',
        image: ARTICLE_IMAGE,
        datePublished: '2026-09-01',
        inLanguage: 'es-AR',
        articleSection: 'Derecho Aduanero',
        author: {
          '@type': 'Person',
          '@id': 'https://estudiocasanegra.com/#francisco-casanegra',
          name: 'Francisco José Casanegra',
          jobTitle: 'Abogado. Magíster en Derecho Administrativo.',
          url: 'https://www.linkedin.com/in/francisco-casanegra-610413191/'
        },
        publisher: {
          '@id': 'https://estudiocasanegra.com/#legalservice'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${ARTICLE_URL}#faq`,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>
          TASA DE ESTADÍSTICA ARGENTINA ANTE LA RESERVA DE LEY | Casanegra &amp; Asociados
        </title>

        <meta
          name="description"
          content="Análisis jurídico sobre la Tasa de Estadística Argentina ante la reserva de ley, su naturaleza tributaria, los fallos Dass Argentina y Colgate Palmolive, el GATT y los decretos 332/2019, 901/2021 y 1140/2024."
        />

        <link rel="canonical" href={ARTICLE_URL} />

        <meta
          property="og:title"
          content="TASA DE ESTADÍSTICA ARGENTINA ANTE LA RESERVA DE LEY"
        />

        <meta
          property="og:description"
          content="Entre la retribución de servicios y la recaudación aduanera."
        />

        <meta property="og:image" content={ARTICLE_IMAGE} />
        <meta property="og:url" content={ARTICLE_URL} />

        <meta property="og:type" content="article" />
        <meta
          property="og:site_name"
          content="Estudio Jurídico Casanegra & Asociados"
        />
        <meta property="og:locale" content="es_AR" />

        <meta name="twitter:card" content="summary_large_image" />

        <meta
          name="twitter:title"
          content="TASA DE ESTADÍSTICA ARGENTINA ANTE LA RESERVA DE LEY"
        />

        <meta
          name="twitter:description"
          content="Entre la retribución de servicios y la recaudación aduanera."
        />
        <meta name="twitter:image" content={ARTICLE_IMAGE} />

        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <Header />
      <WhatsAppButton />

      <main className="bg-background text-foreground min-h-screen">
        {/* Banner Superior / Encabezado */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-primary/10 via-background to-background border-b border-border/40">
          <div className="container-custom max-w-4xl px-4">
            <Link
              to="/articulos"
              className="inline-flex items-center text-sm font-medium text-primary hover:text-secondary transition-colors mb-8 group"
            >
              <span className="transform group-hover:-translate-x-1 transition-transform mr-2">←</span> Volver a Artículos
            </Link>

            <div>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 px-3.5 py-1.5 rounded-full shadow-sm">
                  Derecho Aduanero
                </span>

                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/60"></span>
                  01 Sep 2026
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight mb-8">
                TASA DE ESTADÍSTICA ARGENTINA ANTE LA RESERVA DE LEY: ENTRE LA RETRIBUCIÓN DE SERVICIOS Y LA RECAUDACIÓN ADUANERA:
              </h1>

              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-serif font-bold text-primary text-xl border border-primary/30">
                  FC
                </div>
                <div>
                  <p className="font-semibold text-base text-foreground leading-none mb-1">
                    FRANCISCO JOSÉ CASANEGRA.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Abogado. Magíster en Derecho Administrativo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contenido del Artículo */}
        <section className="py-12 md:py-16">
          <div className="container-custom max-w-4xl px-4">
            {/* Fondo blanco (bg-white) y texto azul (text-blue-900) */}
            <article className="bg-white border border-border/60 rounded-2xl p-6 sm:p-10 md:p-14 shadow-xl backdrop-blur-sm space-y-6 text-blue-900 text-base md:text-lg leading-relaxed">
              
              <p className="leading-relaxed">
1. Como señala Basaldúa[1] siempre fue de gran interés para los estados el conocimiento de las mercaderías que importan y exportan y los tributos que se perciben por dicho motivo.
La institución más idónea para conocer lo que ingresa y lo que egresa de un estado es la Aduana, por esa razón las autoridades le asignaron esa función[2].
              </p>

              <p className="leading-relaxed">
                La realización de la actividad mencionada generaba costos que las Aduanas decidieron cobrarle directamente al importador, el denominado “servicio de estadística”[3]
              </p>

              <p className="leading-relaxed">
                La institución más idónea para conocer lo que ingresa y lo que egresa de un estado es la Aduana, por esa razón las autoridades le asignaron esa función[2].
              </p>

              <p className="leading-relaxed">
2. El tributo que percibe la Administración mediante el servicio de estadística es una tasa, y  a diferencia del impuesto, se exige que el estado organice o servicio o prestación a cambio de la tasa y lo ponga a disposición del sujeto pasivo, quienes deben pagarlo de manera obligatoria aunque no lo utilicen.[4]
              </p>

              <p className="leading-relaxed">
                Además de lo señalado debe existir proporcionalidad existente entre el servicio o prestación que se pone a disposición por intermedio del estado ya que tiene por causa una prestación individualizada que beneficia al sujeto pasivo, y que, por ende, debe guardar cierta proporción con el costo del servicio prestado[5]
              </p>

              <p className="leading-relaxed">
3.  La tasa de estadística es percibida con motivo de determinadas importaciones para consumo y tiene su fuente inmediata en los artículos 762 a 766 del Código Aduanero[6]. 
La Constitución Nacional atribuye al Congreso la imposición de contribuciones (arts. 4, 17, 52 y 75, incs. 1 y 2). La Corte Suprema ha sostenido de manera constante que la legalidad comprende la creación del tributo y sus elementos esenciales: hecho imponible, sujetos, base, alícuota y exenciones.
              </p>

              <p className="leading-relaxed">
                En “Camaronera Patagónica”[7] declaró inválida la fijación de derechos de exportación por una autoridad administrativa sobre la base de una habilitación que no contenía límites suficientes. También precisó que una ley posterior puede ratificar hacia el futuro la normativa delegada, pero no sanear retroactivamente cobros efectuados sin cobertura legal válida.
              </p>

              <div className="pt-6 border-t border-border/40">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-blue-900 mb-6 leading-snug">
4.  Las Normas en crisis: Los Decretos 332/2019 (vigente hasta el 31/12/2019), 901/21 (vigente hasta el 31/12/2024) , y 1140/2024 (vigente de 31/12/2024 hasta 21/12/2027):
                </h2>
                
                <div className="space-y-6">
                  <p className="leading-relaxed">
                    Durante el transcurso de varios años, y luego de una disputa contra nuestro país en el marco de la Organización Mundial del Comercio (OMC Documento WT/DS56/R), la alícuota de la Tasa de Estadística permaneció en un 0,5%, con un tope máximo de U$S 500, conforme lo establecido por  el decreto 108/99 dictado por el PEN .
                  </p>

                  <p className="leading-relaxed">
                    No obstante, en el mes de mayo de 2019 por medio del Decreto Nº 332/19 la alícuota fue elevada al 2,5% en forma transitoria hasta el 31 de diciembre de 2019. En dicha oportunidad, también fueron modificados los topes máximos a aplicar, incrementando los mismos en forma considerable hasta los U$S 125.000 en el caso de importaciones mayores a un valor en aduana de U$S 1.000.000.
                  </p>

                  <p className="leading-relaxed">
                    Posteriormente, y antes que finalice la vigencia del Decreto N° 332/19, la Ley de Solidaridad Social y Reactivación Productiva en el Marco de la Emergencia Pública (Ley Nro. 27.541), y su Decreto Reglamentario N° 99/19 fijaron una nueva alícuota para el pago de la tasa de estadística en las destinaciones definitivas de importación para consumo en un tres por ciento (3%), esta vez con vigencia hasta el 31 de diciembre de 2020, <strong>posteriormente prorrogado hasta el 31 de diciembre de 2021 por el Decreto N° 1057/20.</strong>
                  </p>

                  <p className="leading-relaxed">
                    <strong>Finalmente, el 31 de diciembre de 2021, fue publicado en el Boletín Oficial el Decreto N° 901/21, por medio del cual, en el tema que nos ocupa, el Poder Ejecutivo Nacional dispuso prorrogar hasta el 31 de diciembre de 2024 la alícuota del 3% correspondiente a la liquidación de Tasa de Estadística que aplica sobre las destinaciones definitivas de importación para consumo.</strong>
                  </p>

                  <p className="leading-relaxed">
                    Asimismo, prorroga la vigencia de los montos máximos a percibir de acuerdo al monto de la base imponible de la mercadería a importar, como también mantiene las excepciones al pago de la tasa de estadística para todas las operaciones que se encuentren alcanzadas por dicho beneficio.
    Las disposiciones del mencionado Decreto comenzaron a regir a partir del 1° de enero de 2022.
                  </p>

                  <p className="leading-relaxed">
                    Efectivamente, el art. VIII del GATT de 1994 dispone que las tasas aduaneras “se limitarán al coste aproximado de los servicios prestados y no deberán constituir una protección indirecta de los productos nacionales ni gravámenes de carácter fiscal aplicados a la importación o a la exportación”.
                  </p>

                  <p className="leading-relaxed">
                    Los incrementos dispuestos por no cumplen con los parámetros fijados por el GATT ni tampoco reflejan la proporcionalidad del servicio estadístico de carácter general que supone debe solventar.
    Ello sumado al hecho que los aumentos se fijaron de manera temporal pero luego se prorrogan indefinidamente, no podemos más que concluir que la incrementada alícuota de la Tasa de Estadística no puede relacionarse y supera en exceso los servicios efectivamente prestados en contraprestación a su pago, y en consecuencia constituye un tributo encubierto, en clara contravención a los términos del GATT.
                  </p>

                  <p className="leading-relaxed">
                    Como miembro de la OMC nuestro país debe dar cumplimiento a las disposiciones del GATT, no obstante, lejos de fomentar la apertura de la economía local al comercio mundial, este tipo de medidas no hace más que frustrar todo empeño por competir con economías más responsables y consecuentes con sus operadores de comercio exterior.
                  </p>

                  <p className='leading-relaxed'>
                    El Decreto 1140 dictado el 30/12/2024, mediante el cual el PEN extendió la vigencia del porcentual de la tasa de estadística del 3% hasta el 31/12/2027.
                  </p>
    
                  <p className="leading-relaxed">
                    Interesa destacar que la justificación del decreto PEN 1140/24 respecto a que tal prórroga se sustenta en las facultades conferidas en el inciso 1 del art. 99 de la CN, así como por los Artículos 764 y 765 del CA, se torna inconsistente toda vez que la aludida norma constitucional no destituye los alcances taxativos del inciso 3 de la misma que prohíbe terminantemente al PEN dictar normas sobre tributos. Esto último, habida cuenta que el principio de reserva legal en materia tributaria tampoco cede en caso de que se actúe mediante el mecanismo de la delegación legislativa prevista en el art. 76 de nuestra Carta Magna.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border/40">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-blue-900 mb-6 leading-snug">
                  <strong>5. Fallo Dass Argentina S.R.L.:</strong>
                </h2>

                <div className="space-y-6">
                  <p className="leading-relaxed">
                    En “Dass Argentina SRL c/ EN-DGA”[9], la Sala I de la Cámara Nacional de Apelaciones en lo Contencioso Administrativo Federal <strong>confirmó, por mayoría, la inconstitucionalidad del Decreto 332/2019 que establecía una alícuota del 2,5% y ordenó a la demandada la devolución de lo abonado por encima del 0,5 %.</strong>
                  </p>

                  <p className="leading-relaxed">
                    Corresponde destacar que el decreto 108/99 dictado por el PEN había fijado la alícuota de la tasa de estadística en un 0,5% sobre el valor FOB de las mercaderías importadas.
                  </p>

                  <p className="leading-relaxed">
                    Luego, el PEN, mediante decreto 332/19, estableció hasta el 31/12/2019, en un 2,5% la alícuota de la tasa de estadística contemplada en el art. 762 del CA, que reza: "La importación y la exportación, fuere definitiva o suspensiva, respecto de la cual se prestare con carácter general un servicio estadístico, podrá estar gravada con una tasa AD VALOREM por tal concepto".
                  </p>

                  <p className="leading-relaxed">
                    <strong>La mayoría entendió que la doctrina de “Camaronera Patagónica” era aplicable al caso porque la habilitación del artículo 764 carecía de pautas y límites precisos. Además, consideró que la Ley 23.664 que había fijado una alícuota del 3 %  no estaba vigente cuando ocurrieron los hechos de 2019 de modo que no podía operar como cobertura legal actual del aumento.</strong>
                  </p>

                  <p className="leading-relaxed">
                    <strong>Primera Instancia: El fallo de primera instancia dispuso:</strong>
                  </p>

                  <div className="pl-4 border-l-2 border-primary/40 space-y-4 my-4">
                    <p className="leading-relaxed">
                      <strong>A) Declarar la inconstitucionalidad del decreto PEN 332/19 porque elevó la alícuota de la tasa estadística prevista en el art. 764 del CA sin que existieran pautas y límites precisos mediante una clara política legislativa. De modo tal que el PEN ha incursionado en una materia reservada al PLN.</strong>
                    </p>

                    <p className="leading-relaxed">
                      <strong>B) Ordena al servicio aduanero que efectúe la liquidación de las sumas abonadas en concepto de tasa de estadística en la parte que supere el monto a pagar con la aplicación de la alícuota del 0,5% que regía anteriormente. Indica el decisorio que la devolución debe realizarse en moneda nacional según la doctrina establecida por la CSJN en la causa "CENCOSUD SA (TF 29.535-A) c/ DGA" del 15/05/201</strong>
                    </p>

                    <p className="leading-relaxed">
                      <strong>C) Las sumas a reintegrar deberán liquidarse desde la solicitud de repetición expresada en el escrito titulado "AMPLIA DEMANDA" hasta el 31/08/2022, aplicando la tasa efectiva mensual publicada por AFIP - conforme Art. 4, 1° párrafo 6 de la Resolución ME nro. 599/2019- y, desde el 01/09/2022 hasta el momento del efectivo pago, aplicando la tasa del Art. 4° de la Resolución ME nro. 559/22.</strong>
                    </p>
                  </div>

                  <p className="leading-relaxed">
                    "DASS ARGENTINA SRL" Y AFIP-DGA apelaron la sentencia de grado y expresaron agravios.
                  </p>

                  <p className="leading-relaxed">
                    <strong>Sentencia de Cámara:</strong>
                  </p>

                  <p className="leading-relaxed">
                    La Sala 1 de la Cámara Federal en lo contencioso administrativo confirmó el fallo de primera instancia, pero con una disidencia.
                  </p>

                  <p className="leading-relaxed">
                    En el voto de la mayoría Dr. Rodolfo Eduardo FACIO señaló:
                  </p>

                  <p className="leading-relaxed">
                    A) La naturaleza tributaria del derecho de exportación emana del art. 724 del CA pues grava el hecho imponible de la exportación de la mercadería para consumo, involucrando una carga pecuniaria coactiva para el sujeto pasivo que realice la acción gravada prevista por la norma con destino a las arcas públicas.
                  </p>

                  <p className="leading-relaxed">
                    Es por su naturaleza un tributo -específicamente, un impuesto- más allá de los fines que con él se hayan querido lograr. Textualiza el voto que la autorización prevista en el art. 755 del CA para el cumplimiento de finalidades fiscales y extrafiscales, han sido conferidas sin establecer mínimamente los elementos esenciales del tributo de que se trata.
                  </p>

                  <p className="leading-relaxed">
                    <strong>Prosigue mencionando que se admite que el legislador sancione una ley estableciendo una clara manifestación de su decisión política de ratificar la legislación delegada, si ello constituye voluntad expresa del PLN de conferir rango de ley al contenido de las normas dictadas previamente a la vigencia de éstas. (Fallos: 321:347, considerando 10).</strong>
                  </p>

                  <p className="leading-relaxed">
                    <strong>En las normas citadas por el PEN para fundar el decreto 332/19 -expresa el Dr. FACIO- no se encuentra delineada o trazada una clara política legislativa como exige la jurisprudencia de la CSJN conforme a la doctrina "CAMARONERA PATAGONICA"para afirmar que existe por parte del PLN una delegación en el PEN que valide la modificación de la alícuota de la tasa de estadística creada por el Art. 762 del CA. </strong>
                  </p>

                  <p className="leading-relaxed">
                    B) Refiere que la diferencia entre derecho de exportación y la tasa de estadística es irrelevante si se la contrasta con el principio de reserva de ley en materia tributaria. Porque ello no es una expresión jurídica formal, sino que constituye una garantía sustancial en este campo, habida cuenta que su esencia es corolario de la representatividad de los contribuyentes, abarcando la creación de impuestos, tasas y contribuciones, así como las modificaciones de elementos esenciales que componen el tributo, o sea, el hecho imponible, la alícuota, los sujetos alcanzados y las exenciones. (Fallos: 329:1554).  <strong>Sucede que, no es posible identificar una ley formal que, a la fecha en que fueron oficializadas las importaciones aquí involucradas, haya otorgado un rango legal al incremento establecido por el decreto PEN 332/19.</strong>
                  </p>

                  <p className="leading-relaxed">
                    C) De allí que, en consonancia con lo decidido por la sentencia de grado, <strong>la devolución debe efectuarse en la misma moneda en que se efectuaron los pagos</strong>.
                    El voto en análisis cita las causas de la Sala I de la CNACAF "GS GRAFICA SRL c/ EN/DGA s/ Dirección Gral. De Aduanas"; "SANCOR CUL (TFN 28722-A) c/ DGA s/ recurso directo de organismo externo"; "DASS ARGENTINA SRL c/ EN-DGA s/ proceso de conocimiento" [Juzgado nro. 12] pronunciamiento del 31 de julio de 2018, del 3 de octubre de 2019 y del 13 de noviembre de 2023, entre otras)
                  </p>

                  <p className="leading-relaxed">
                    D)  que las objeciones relativas a la tasa de interés fijada en la Resolución 559/2022 del ME no pueden ser admittedas pues se formularon en forma genérica, no explicándose el motivo por el cual producen daño al derecho de propiedad (Sala I CNACAF en "TORTORELLI, Pedro c/ EN - AFIP ley 20.628 s/ amparo ley 16.986 del 30 de abril de 2024).
                  </p>

                  <p className="leading-relaxed">
                    <strong>El voto en disidencia de la Dra. DO PICO:</strong>
                  </p>

                  <p className="leading-relaxed">
                    A) Que no resulta acertada la aplicación directa o lineal de la doctrina "CAMARONERA PATAGONICA", pues, más allá de la delegación emergente del art. 764 del CA, la tasa de estadística se encuentra respaldada por una ley formal del Congreso de la Nación (ley 23.664) que establece una alícuota más gravosa que la cuestionada por la firma importadora.
                  </p>

                  <p className="leading-relaxed">
                    B) Al referirse a los argumentos de la actora, el voto señala que dicha parte se limitó a sostener que el pago de la tasa de estadística implicó un avasallamiento a su derecho de propiedad y que el decreto PEN 332/19 contradice las disposiciones del GATT, agregando asimismo que el servicio prestado como tasa no se condice con el costo que el mismo implica.
                  </p>

                  <p className="leading-relaxed italic bg-blue-50/50 p-4 rounded-lg border-l-2 border-blue-300">
                    <strong><em>C) Al respecto la actora sólo ofreció y acompañó como prueba los despachos de importación para consumo oficializados de los cuales surge el pago cuestionado, en que su línea argumental adolece de solidez suficiente para habilitar un examen acerca de la razonabilidad del aumento de la alícuota de la tasa de estadística en función de la prestación del servicio efectivamente proporcionado. Sucede, prosigue el voto, que no se aportan datos que permitan evaluar el aspecto económico involucrado.</em></strong>
                  </p>

                  <p className="leading-relaxed">
                    D) Expresa el voto que la CSJN ha sostenido en forma reiterada que la declaración de inconstitucionalidad de una norma implica un acto de suma gravedad institucional y por ello es considerado la última RATIO del orden jurídico (Fallos: 302:457; 346:182, entre otros). Por ello, sólo corresponde declararla cuando la repugnancia sea manifiesta, requiriéndose de manera inexcusable un sólido desarrollo argumental y la demostración de un agravio determinado y específico. (Fallos: 249:51; 299:291; 335:2333; 338:1444, 1504; 339:323, 1277; 340:669).
                  </p>

                  <p className="leading-relaxed">
                    E) Los despachos "supra" aludidos solo informan que a la actora le exigieron el pago de un tributo en concepto de tasa de estadística con alícuota prevista en el decreto PEN 332/19, pero ello no se torna idóneo para acreditar la afectación de los derechos invocados. Esto último pues, dicha circunstancia podrá poner de relieve la mayor o menor bondad de un sistema tributario sobre otro más no la repugnancia a las cláusulas constitucionales (Fallos: 320:1166; 328:2567; 333:527; 342:411, entre otros, y, esta sala I, causa 37.899/16 "COFCO ARGENTINA SA c/ EN AFIP-DGI", fallo del 23/11/2023).
                  </p>

                  <p className="leading-relaxed">
                    F) A ello, aduna el voto que aun cuando se avizoraba una contradicción por parte del Estado Nacional respecto a las Reglamentaciones -en general- con la OMC, ello no irradia efectos directos hacia los particulares (CNACAF Sala IV "ADIDAS" del 25/03/2010; "INC SA (TFN 28.845- A) c/ DGA, del 28/02/2012 [Sala II] y Sala V INC SA c/ DGA Resolución 69/08 ADBA", del 14/07/2015)
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border/40">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-blue-900 mb-6 leading-snug">
                  <strong>6: Fallo Colgate Palmolive:</strong>
                </h2>

                <div className="space-y-6">
                  <p className="leading-relaxed">
                    La discusión reaparece en “Colgate Palmolive Argentina SA c/ DGA” [9]:
    La doctrina del fallo Dass S.R.L.  fue receptada más recientemente de forma unánime por la Sala B de la Cámara Federal de Mendoza en la causa "Colgate-Palmolive”. El tribunal mendocino ratificó la invalidez de los artículos 1 y 2 del Decreto 332/2019, concluyendo que la disposición del artículo 764 del Código Aduanero, utilizada como fundamento del dictado del citado Decreto, no refiere al seguimiento de una política legislativa clara en los términos exigidos por la Corte Suprema de Justicia de la Nación.
                  </p>

                  <p className="leading-relaxed">
                    Ante esta decisión la DGA presentó el pasado 2 de julio, Recurso Extraordinario y la Sal B de la Cámara Federal de Apelaciones lo declaró admisible.
                  </p>

                  <p className="leading-relaxed">
                    El Fisco sostuvo que el decreto tiene sustento legal en la delegación prevista en los artículos 762 a 766 del Código Aduanero, que faculta al Poder Ejecutivo a fijar y modificar la alícuota de la tasa en trato, y cuestionó la sentencia por arbitrariedad y por afectar la recaudación fiscal con gravedad institucional, indicando la falta de aplicabilidad de la doctrina “Camaronera Patagónica” en el caso.
                  </p>

                  <p className="leading-relaxed">
                    La empresa peticionante, por su parte, rechazó la existencia de una verdadera cuestión federal, sosteniendo que el Estado sólo expresa una discrepancia con la interpretación normativa de la Cámara. Reafirmó que el incremento del 500% en la alícuota no guarda relación con el costo real del servicio estadístico, que la delegación del artículo 764 no fija una política legislativa clara, y que la tasa contradice el artículo VIII del GATT.
                  </p>

                  <p className="leading-relaxed">
                    Para conceder el recurso, la Cámara consideró que la sentencia recurrida es definitiva y que existe cuestión federal en los términos del art. 14, inc. 3° de la ley 48, dada la interpretación en juego del Código Aduanero y el Decreto 332/2019, sumado a la trascendencia económica y jurídica del tema.
                  </p>

                  <p className="leading-relaxed">
                    La concesión del recurso reconoce una cuestión federal directa sobre la interpretación del Código Aduanero y la validez constitucional del decreto (Pampina y Fiandesio, 2026)[11]
                  </p>

                  <p className="leading-relaxed">
                    La definición de la Corte no solo será clave para los importadores que buscan recuperar sumas abonadas en exceso, sino que -además- el Máximo Tribunal tendrá la oportunidad de fijar un criterio uniforme sobre los límites de la delegación legislativa en materia tributaria.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border/40">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-blue-900 mb-6 leading-snug">
                  <strong>7. Sport Icon c/ ARCA - DGA [10]: La inconveniencia del planteo de medidas Cautelares:</strong>
                </h2>
                <div className="space-y-6">
                  <p className="leading-relaxed">
                    En la causa "Sport Icon”6, la Sala V de la CNACAF confirmó recientemente el rechazo de una medida cautelar interpuesta contra el Decreto 1140/2024, que prorrogó la alícuota del 3% de la tasa de estadística hasta el 31/12/2027.
                  </p>
                  <p className="leading-relaxed">
                    Este pronunciamiento intermedio denegó la medida cautelar solicitada por el importador basándose en que <strong>el examen de la verosimilitud del derecho exige indagar sobre la constitucionalidad del régimen —lo cual excede el instituto cautelar y amenazaba con confundirse con el objeto principal de la demanda de fondo resulta evidente que el debate de fondo respecto de la validez constitucional de las prórrogas por Decreto de la tasa de estadística, sin una ley formal que otorgue rango legal a los sucesivos incrementos dispuestos, sigue plenamente vigente.</strong>
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-border/40">
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-blue-900 mb-6 leading-snug">
                  <strong>8.  Acción Declarativa de Inconstitucionalidad como vía idónea:</strong>
                </h2>
                <div className="space-y-6">
                  <p className="leading-relaxed">
                    La acción declarativa de inconstitucionalidad es la vía para plantear directamente la inconstitucionalidad de los Decretos  N° 1057/20, y N° 901/2, y N° 1140/24, debiendo ampliar la demanda luego de la admisión de la misma solicitando se condene al Estado Nacional a restituir los tributos percibidos ilegítimamente, desde enero del año 2021 hasta el día de la fecha, y lo posterior a esta demanda, en materia de exceso en el cobro de la tasa estadística que haya superado la alícuota del cero coma cinco por ciento (0,5 %), más intereses, debiendo aplicar la tasa pasiva promedio que publica el Banco Central de la República Argentina, más costas.
                  </p>
                  <p className="leading-relaxed">
                    El planteo por esta vía evita la dilación que demandaría el procedimiento administrativo previo, y el agotamiento de la vía para lograr que se habilite la instancia contencioso administrativa.
                  </p>
                  <p className="leading-relaxed">
                    No deben  plantearse con la demanda medidas cautelares que tengan identidad parcial o total con el fondo de la acción (declaración de inconstitucionalidad), porque no están dados los requisitos legales para plantearlas.
                  </p>
                  <p className="leading-relaxed">
                    Y acá aparece la pregunta que más le interesa a cualquier importador: ¿cómo se recupera efectivamente ese dinero? No se trata de una devolución en saldo a favor dentro del Sistema Malvina. Lo que determina la Justicia se acredita  en una cuenta judicial del Banco Nación con depósito en Aduana, que posteriormente puede transferirse a la cuenta utilizada por el importador.
                  </p>
                  <p className="leading-relaxed">
                    La jurisprudencia aplica indexación sobre los montos a devolver, pero el ajuste resulta bajo en relación a la inflación acumulada desde 2019. Es un dato relevante para quien evalúe la ecuación económica del litigio. Por eso, ya hay estudios reclamando también sobre la cuestión de los intereses.
                  </p>
                  <p className="leading-relaxed"></p>
                </div>
              </div>
            </article>

            {/* Preguntas Frecuentes (GEO / LLMO) */}
            <div className="mt-12 bg-card border border-border/60 rounded-2xl p-6 sm:p-10 shadow-sm">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-primary mb-6">
                Preguntas Frecuentes
              </h2>

              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group bg-background border border-border rounded-xl p-5 transition-all"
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
      </main>

      <Footer />
    </>
  );
}

export default ArticuloPage;