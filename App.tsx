
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ClustersPage from './pages/ClustersPage';
import TeamPage from './pages/TeamPage';
import ProjectsPage from './pages/GenericContentPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';
import { useEffect } from 'react';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const NotFoundPage = () => (
    <div className="flex flex-col items-center justify-center text-center py-24">
        <h1 className="font-teko text-9xl text-blue-light">404</h1>
        <h2 className="font-teko text-4xl mt-4 uppercase text-carbon">Página no encontrada</h2>
        <p className="font-helvetica text-lg mt-2 text-gray-600">Lo sentimos, la página que buscas no existe.</p>
    </div>
);


const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quienes-somos" element={<AboutPage />} />
          <Route path="/clusters" element={<ClustersPage />} />
          <Route path="/clusters/:slug" element={<ClustersPage />} />
          <Route path="/equipo" element={<TeamPage />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
