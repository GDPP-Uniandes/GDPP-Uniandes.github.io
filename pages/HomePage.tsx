
import React from 'react';
import { SectionWrapper, Card } from '../components/ui';
import { clusters } from '../data';
import { BarChart, Users, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => (
  <div className="relative h-[70vh] min-h-[500px] bg-cover bg-center flex items-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1628863353691-0071c8c1874c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870')" }}>
    <div className="absolute inset-0 bg-carbon opacity-60"></div>
    <div className="relative container mx-auto px-6 text-white text-center">
      <h1 className="font-teko text-5xl md:text-7xl uppercase leading-tight tracking-wide">
        Transformamos la investigación en soluciones reales para Colombia.
      </h1>
      <p className="font-helvetica font-light text-lg md:text-xl mt-4 max-w-3xl mx-auto">
        El Grupo de Diseño de Productos y Procesos (GDPP) es una red de innovación nacional anclada en la excelencia académica de la Universidad de los Andes.
      </p>
      <Link to="/quienes-somos" className="mt-8 inline-block bg-blue-main hover:bg-blue-medium text-white font-helvetica py-3 px-8 rounded-full transition-colors duration-300 text-lg">
        Conoce más
      </Link>
    </div>
  </div>
);

const ImpactSection: React.FC = () => {
  const stats = [
    { icon: <BarChart size={40} className="text-blue-main" />, value: "50+", label: "Proyectos Industriales" },
    { icon: <Users size={40} className="text-blue-main" />, value: "30+", label: "Investigadores Activos" },
    { icon: <FlaskConical size={40} className="text-blue-main" />, value: "100+", label: "Publicaciones Científicas" },
  ];
  return (
    <SectionWrapper className="bg-gray-50">
      <h2 className="font-teko text-4xl text-center uppercase text-carbon">Nuestro Impacto</h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {stats.map(stat => (
          <div key={stat.label} className="flex flex-col items-center">
            {stat.icon}
            <p className="font-teko text-5xl text-carbon mt-4">{stat.value}</p>
            <p className="font-helvetica text-lg text-gray-600 mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};


const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <SectionWrapper>
        <h2 className="font-teko text-4xl text-center uppercase text-carbon font-bold">
          Grupo de Diseño de Productos y Procesos (GDPP)
        </h2>
        <div className="mt-6 text-center font-helvetica text-lg text-gray-800 space-y-2">
          <p><strong>Clasificación del Grupo:</strong> A1</p>
          <p><strong>Año Acreditación:</strong> 2018</p>
          <p><strong>Número de Grupo:</strong> COL0074599</p>
        </div>
      </SectionWrapper>
      <SectionWrapper>
        <h2 className="font-teko text-4xl text-center uppercase text-carbon">Clústeres de Investigación</h2>
        <p className="font-helvetica text-lg font-light text-center text-gray-600 mt-4 max-w-3xl mx-auto">
          Nuestra investigación se organiza en cinco clústeres interconectados, diseñados para abordar los desafíos más apremiantes de la industria y la sociedad colombiana.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clusters.map(cluster => (
            <Card key={cluster.slug} title={cluster.name} imageUrl={cluster.imageUrl} link={`/clusters/${cluster.slug}`}>
              <p className="font-helvetica font-light text-gray-700">{cluster.description}</p>
            </Card>
          ))}
        </div>
      </SectionWrapper>
      <ImpactSection />
    </div>
  );
};

export default HomePage;
