import React, { useEffect, useRef } from 'react';
import { Route, Routes, BrowserRouter as Router, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import ScrollToTop from './components/ScrollToTop';
import RouteSeo from './components/RouteSeo';
import WebMcpTools from './components/WebMcpTools';

// Pages
import HomePage from './pages/HomePage';
import AreasPage from './pages/AreasPage';
import ServicesPage from './pages/ServicesPage';
import CitizenshipsAndMigrationPage from './pages/CitizenshipsAndMigrationPage';
import InvestorPage from './pages/InvestorPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import NosotrosPage from './pages/NosotrosPage';
import ArticulosPage from './pages/ArticulosPage';
import ArticuloPage from './pages/ArticuloPage';
import LucroCesanteExpropiacionesPage from './pages/LucroCesanteExpropiacionesPage';
import CiudadaniaInversionPage from './pages/CiudadaniaInversionPage';
import DefensaConsumidorPage from './pages/DefensaConsumidorPage';
import DerechoInmobiliarioPage from './pages/DerechoInmobiliarioPage';
import BambooDefiPage from './pages/BambooDefiPage';
import AmparoFecundacionInVitroPage from './pages/AmparoFecundacionInVitroPage';
import FakeNews from './pages/FakeNews';
import ZurkoProvinciaARTPage from './pages/ZurkoProvinciaARTPage';
import FalloAlianzaFrenteCivicoPage from './pages/FalloAlianzaFrenteCivicoPage';
import NotFoundPage from './pages/NotFoundPage';

// Component to handle hash scrolling on route change
function ScrollToHashElement() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location]);

  return null;
}

function App() {
  const audioRef = useRef(null);

  useEffect(() => {
    const startAudio = () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.5;

        audioRef.current.play().catch((error) => {
          console.log('No se pudo iniciar el audio:', error);
        });
      }

      document.removeEventListener('click', startAudio);
      document.removeEventListener('touchstart', startAudio);
    };

    document.addEventListener('click', startAudio);
    document.addEventListener('touchstart', startAudio);

    return () => {
      document.removeEventListener('click', startAudio);
      document.removeEventListener('touchstart', startAudio);
    };
  }, []);

  return (
    <Router>
      <audio
        ref={audioRef}
        src="https://res.cloudinary.com/crwsvgt8/video/upload/v1787154884/Succession_Main_Title_Theme_-_Orchestral_Intro_Version.mp3"
        loop
        preload="none"
      />
      <ScrollToTop />
      <ScrollToHashElement />
      <WebMcpTools />
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: { fontFamily: 'Poppins, sans-serif' }
        }}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/areas" element={<AreasPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/ciudadanias-migratorio" element={<CitizenshipsAndMigrationPage />} />
        <Route path="/ciudadania-argentina-por-inversion" element={<CiudadaniaInversionPage />} />
        <Route path="/inversiones" element={<InvestorPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/terminos" element={<TermsPage />} />
        <Route path="/articulos" element={<ArticulosPage />} />
        <Route
          path="/articulos/lucro-cesante-expropiaciones"
          element={<LucroCesanteExpropiacionesPage />}
        />
        <Route
          path="/articulos/zurko-provincia-art-regulacion-honorarios"
          element={<ZurkoProvinciaARTPage />}
        />
        <Route
          path="/articulos/amparo-cobertura-fecundacion-in-vitro"
          element={<AmparoFecundacionInVitroPage />}
        />
        <Route
          path="/articulos/fake-news-responsabilidad-medios-buscadores-redes"
          element={<FakeNews />}
        />
        <Route path="/articulos/bamboo-defi" element={<BambooDefiPage />} />
        <Route
          path="/articulos/fallo-alianza-frente-civico-instituciones-democraticas"
          element={<FalloAlianzaFrenteCivicoPage />}
        />
        <Route path="/articulos/tasa-estadistica" element={<ArticuloPage />} />

        {/* Landing Principal de Defensa del Consumidor */}
        <Route path="/defensa-del-consumidor" element={<DefensaConsumidorPage />} />

        {/* Página Principal de Derecho Inmobiliario */}
        <Route path="/derecho-inmobiliario" element={<DerechoInmobiliarioPage />} />

        {/* Redirect específico dentro de /articulos antes del comodín */}
        <Route
          path="/articulos/casanegra-c-luxury-travel-corp"
          element={<Navigate to="/defensa-del-consumidor" replace />}
        />

        <Route path="/articulos/:slug" element={<NotFoundPage />} />

        {/* Redirects para URLs antiguas */}
        <Route path="/ciudadanias" element={<Navigate to="/ciudadanias-migratorio#ciudadanias-extranjeras" replace />} />
        <Route path="/migratorio" element={<Navigate to="/ciudadanias-migratorio#derecho-migratorio" replace />} />
        <Route path="/sobre-nosotros" element={<Navigate to="/nosotros" replace />} />
        <Route path="/areas-practica" element={<Navigate to="/areas" replace />} />
        <Route path="/derecho-inversor" element={<Navigate to="/inversiones" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <RouteSeo />
    </Router>
  );
}

export default App;