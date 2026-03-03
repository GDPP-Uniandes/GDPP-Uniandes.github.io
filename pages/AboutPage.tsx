import React from 'react';
import { SectionWrapper } from '../components/ui';
import { Target, Eye, BarChart, CheckCircle, Handshake } from 'lucide-react';
import { fullProjects } from '../data';

const CompanyCloud: React.FC = () => {
    const getNormalizedCompany = (name: string): string | null => {
        const company = name.trim();
        if (!company || company.length <= 2) return null;

        const upper = company.toUpperCase();

        // Prioritize specific, multi-word names to avoid partial matches
        if (upper.includes('ECOLE POLYTECHNIQUE FEDERALE DE LAUSANNE')) return 'EPFL';
        if (upper.includes('PONTIFICIA UNIVERSIDAD JAVERIANA')) return 'Universidad Javeriana';
        if (upper.includes('UNIVERSIDAD ANTONIO NARIÑO')) return 'Universidad Antonio Nariño';
        if (upper.includes('ALEXANDER VON HUM')) return 'Instituto Humboldt';
        if (upper.includes('SISTEMA GENERAL DE REGALIAS')) return 'SGR';
        if (upper.includes('OLEODUCTO DE COLOMBIA')) return 'ODC';
        if (upper.includes('PLANEACION ENERGETICA')) return 'UPME';
        if (upper.includes('BANANEROS DE COLOMBIA')) return 'Cenibanano';
        if (upper.includes('FUNDACION SANTAFE DE BOGOTA')) return 'Fundación Santafé';
        if (upper.includes('GREEN COFFEE COMPANY')) return 'Green Coffee Co.';
        if (upper.includes('MEALS MERCADEO DE ALIMENTOS')) return 'Meals de Colombia';
        if (upper.includes('ROYAL ACADEMY OF ENGINEERING')) return 'Royal Academy of Engineering';
        if (upper.includes('GGGI-GLOBAL GREEN GROWTH INSTITUTE')) return 'GGGI';
        
        // General cases and acronyms
        if (upper.includes('MINCIENCIAS')) return 'Minciencias';
        if (upper.includes('COLCIENCIAS')) return 'Minciencias'; // Merged
        if (upper.includes('UNIANDES')) return 'UNIANDES';
        if (upper.includes('ICESI')) return 'Universidad ICESI';
        if (upper.includes('CENIBANANO')) return 'Cenibanano';
        if (upper.includes('ODC')) return 'ODC';
        if (upper.includes('UPME')) return 'UPME';
        if (upper.includes('SGR')) return 'SGR';
        if (upper.includes('AGROSAVIA')) return 'Agrosavia';
        if (upper.includes('ENEL')) return 'Enel';
        if (upper.includes('EMGESA')) return 'Enel'; // Merged
        if (upper.includes('BELCORP')) return 'Belcorp';
        if (upper.includes('TICSA')) return 'TICSA';
        if (upper.includes('JABBLE')) return 'Jabble';
        if (upper.includes('GIZ')) return 'GIZ';
        if (upper.includes('FRONTERA')) return 'Frontera Energy';
        if (upper.includes('ARL SURA')) return 'ARL Sura';

        // Fallback to a cleaned version of the original name
        const cleaned = company.replace(/(S\.A\.S|SAS|S\.A|SA|LTD|LTDA|CORPORATION|DE COLOMBIA|ENGINEERING)/gi, '').trim();
        return cleaned.length > 2 ? cleaned : null;
    };

    const companyCounts = fullProjects.reduce<Record<string, number>>((acc, project) => {
        const companiesStrings = project.company.split('-').map(c => c.trim());
        const uniqueNormalizedCompaniesForProject = new Set<string>();

        companiesStrings.forEach(companyStr => {
            const normalized = getNormalizedCompany(companyStr);
            if (normalized) {
                uniqueNormalizedCompaniesForProject.add(normalized);
            }
        });

        uniqueNormalizedCompaniesForProject.forEach(company => {
            acc[company] = (acc[company] || 0) + 1;
        });

        return acc;
    }, {});

    const companies = Object.entries(companyCounts).sort(([, countA], [, countB]) => countB - countA);
    const maxCount = Math.max(...companies.map(([, count]) => count), 0);
    const minCount = Math.min(...companies.map(([, count]) => count), 1);

    const getFontSizeClass = (count: number) => {
        const range = maxCount - minCount;
        if (range <= 1) return 'text-3xl';
        
        const ratio = (count - minCount) / range;
        
        if (ratio > 0.8) return 'text-6xl';
        if (ratio > 0.6) return 'text-5xl';
        if (ratio > 0.4) return 'text-4xl';
        if (ratio > 0.2) return 'text-3xl';
        return 'text-2xl';
    };
    
    return (
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 p-4 rounded-lg">
            {companies.map(([name, count]) => (
                <span 
                    key={name} 
                    className={`${getFontSizeClass(count)} font-teko text-gray-700 hover:text-blue-main transition-colors duration-300`}
                    title={`${count} proyecto(s)`}
                >
                    {name}
                </span>
            ))}
        </div>
    );
}


const AboutPage: React.FC = () => {
  const coreValues = [
    { icon: <Target className="text-blue-main" size={32} />, title: "Misión", text: "Desarrollar y transferir soluciones científico-tecnológicas que resuelvan problemas concretos de la industria colombiana y contribuyan a las necesidades prioritarias del país, a través de nuestros clústeres especializados que trabajan en colaboración con el sector productivo y entidades nacionales para impulsar el desarrollo sostenible, la innovación tecnológica y el bienestar social." },
    { icon: <Eye className="text-blue-main" size={32} />, title: "Visión", text: "Ser un grupo de investigación de excelencia que responde eficazmente a los desafíos industriales y nacionales de Colombia, aportando soluciones prácticas para empresas químicas, alimentarias y sectores afines, mediante investigación aplicada que atiende tanto las necesidades inmediatas del sector productivo como las prioridades estratégicas del país." },
    { icon: <CheckCircle className="text-blue-main" size={32} />, title: "Objetivo", text: "Aportar soluciones viables a los desafíos específicos de la industria colombiana mientras contribuimos al desarrollo nacional en áreas estratégicas." },
    { icon: <BarChart className="text-blue-main" size={32} />, title: "Impacto", text: "Fortalecer la competitividad sectorial y el bienestar nacional mediante soluciones científico-tecnológicas que respondan simultáneamente a los retos empresariales y a las necesidades prioritarias del país." },
  ];

  const pillars = [
    { title: "Diseño Integrado de Productos y Procesos", text: "Consideramos holísticamente tanto el producto final como su ruta de producción." },
    { title: "Diseño Multiescala", text: "Abordamos los problemas considerando simultáneamente diferentes niveles (molecular, micro y macro) para desarrollar soluciones racionales, robustas y completas." },
  ];

  return (
    <>
      <div className="bg-blue-main text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-teko text-5xl uppercase">Quiénes Somos</h1>
          <p className="font-helvetica font-light text-lg mt-2 max-w-3xl mx-auto">Conocimiento que conecta: talento, innovación y alianzas para transformar la industria y la sociedad.</p>
        </div>
      </div>

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {coreValues.map(value => (
            <div key={value.title} className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">{value.icon}</div>
              <div>
                <h3 className="font-teko text-3xl uppercase text-carbon">{value.title}</h3>
                <p className="font-helvetica font-light text-gray-700 mt-2">{value.text}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-teko text-4xl uppercase text-carbon">El GDPP</h2>
            <p className="font-helvetica font-light text-gray-700 mt-4 leading-relaxed">
              En respuesta a los nuevos desafíos globales y nacionales, el GDPP ha evolucionado. Hemos adoptado un modelo de trabajo ágil y colaborativo, estructurado en clústeres de investigación dinámicos. Este enfoque nos permite abordar problemas complejos de manera más efectiva, fomentando la sinergia entre diferentes áreas del conocimiento y fortaleciendo nuestra alianza con el sector productivo.
            </p>
          </div>
          <div>
            <img src="https://ingenieria.uniandes.edu.co/sites/default/files/facultad-ingenieria/noticias/edificio-mario-laserna-uniandes-noche.jpg" alt="Edificio Mario Laserna de la Universidad de los Andes" className="rounded-lg shadow-xl w-full h-auto object-cover"/>
          </div>
        </div>
      </SectionWrapper>
      
      <SectionWrapper>
        <h2 className="font-teko text-4xl text-center uppercase text-carbon">Nuestros Pilares Metodológicos</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pillars.map(pillar => (
            <div key={pillar.title} className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-main">
              <h3 className="font-teko text-3xl uppercase text-carbon">{pillar.title}</h3>
              <p className="font-helvetica font-light text-gray-700 mt-2">{pillar.text}</p>
            </div>
          ))}
        </div>
        <p className="font-helvetica font-light text-gray-700 mt-8 text-center max-w-4xl mx-auto leading-relaxed">
            Este enfoque integrado nos permitirá catalizar la transformación sostenible de la industria a través de clústeres especializados y colaborativos, generando soluciones innovadoras en áreas estratégicas.
        </p>
      </SectionWrapper>
      <SectionWrapper className="bg-gray-50">
          <div className="text-center">
            <div className="flex justify-center mb-4"><Handshake className="text-blue-main" size={40}/></div>
            <h2 className="font-teko text-4xl uppercase text-carbon">Alianzas Estratégicas</h2>
            <p className="font-helvetica font-light text-gray-700 mt-4 max-w-3xl mx-auto">
              Colaboramos activamente con empresas líderes en diversos sectores y entidades nacionales para asegurar que nuestra investigación tenga un impacto real y relevante. A continuación se presentan nuestros valiosos colaboradores:
            </p>
            <div className="mt-8 max-w-5xl mx-auto">
                <CompanyCloud />
            </div>
          </div>
      </SectionWrapper>
    </>
  );
};

export default AboutPage;