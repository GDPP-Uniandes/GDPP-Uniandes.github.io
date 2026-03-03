
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { clusters } from '../data';
import { SectionWrapper, Card, Accordion } from '../components/ui';
import { ArrowLeft } from 'lucide-react';
import type { Cluster } from '../types';

const ClusterDetail: React.FC<{ cluster: Cluster }> = ({ cluster }) => {
    return (
        <div>
            <div className="bg-gray-50">
                <div className="container mx-auto px-6 py-8">
                    <Link to="/clusters" className="flex items-center text-blue-main hover:underline font-helvetica mb-8">
                        <ArrowLeft size={18} className="mr-2" /> Volver a todos los clústeres
                    </Link>
                </div>
            </div>
             <div className="relative h-[40vh] bg-cover bg-center" style={{ backgroundImage: `url(${cluster.imageUrl})` }}>
                <div className="absolute inset-0 bg-carbon/60 flex items-center justify-center">
                    <h1 className="font-teko text-5xl md:text-6xl text-white uppercase text-center tracking-wide">{cluster.name}</h1>
                </div>
            </div>

            <SectionWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <h2 className="font-teko text-3xl uppercase text-carbon">Descripción General</h2>
                        <p className="font-helvetica font-light text-lg text-gray-700 mt-4 leading-relaxed">{cluster.description}</p>
                        
                        <h2 className="font-teko text-3xl uppercase text-carbon mt-12">Líneas de Trabajo Principales</h2>
                        <div className="mt-4">
                            <Accordion items={cluster.workLines} />
                        </div>
                    </div>
                    <div>
                        <h2 className="font-teko text-3xl uppercase text-carbon mb-4">Líder del Clúster</h2>
                        <Card 
                            imageUrl={cluster.leader.imageUrl} 
                            title={cluster.leader.name} 
                            subtitle={cluster.leader.role} 
                            imagePosition={cluster.leader.imagePosition}
                        />
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};

const ClustersList: React.FC = () => {
    return (
        <>
            <div className="bg-blue-main text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="font-teko text-5xl uppercase">Clústeres de Investigación</h1>
                    <p className="font-helvetica font-light text-lg mt-2 max-w-3xl mx-auto">Nodos de innovación para resolver los grandes desafíos de la industria.</p>
                </div>
            </div>
            <SectionWrapper>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {clusters.map(cluster => (
                        <Card key={cluster.slug} title={cluster.name} imageUrl={cluster.imageUrl} link={`/clusters/${cluster.slug}`}>
                            <p className="font-helvetica font-light text-gray-700">{cluster.description}</p>
                        </Card>
                    ))}
                </div>
            </SectionWrapper>
            <SectionWrapper className="bg-gray-50">
                <div className="text-center">
                    <h2 className="font-teko text-4xl uppercase text-carbon">Mapa de Interconexión</h2>
                    <p className="font-helvetica text-lg font-light text-center text-gray-600 mt-4 max-w-3xl mx-auto">
                        Visualice las sinergias y colaboraciones entre nuestros clústeres de investigación. Este mapa interactivo muestra cómo nuestras líneas de trabajo se conectan para generar soluciones innovadoras y multidisciplinarias.
                    </p>
                    <div className="mt-8">
                    <a 
                        href="https://claude.ai/public/artifacts/a9871f6c-462a-43e9-99aa-a104f5cba573" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-main hover:bg-blue-medium text-white font-helvetica py-3 px-8 rounded-full transition-colors duration-300 text-lg"
                    >
                        Explorar Mapa Interactivo
                    </a>
                    </div>
                    <div className="mt-8 max-w-3xl mx-auto">
                        <a href="https://claude.ai/public/artifacts/a9871f6c-462a-43e9-99aa-a104f5cba573" target="_blank" rel="noopener noreferrer" className="block rounded-lg shadow-lg overflow-hidden group">
                            <img 
                                src="https://i.postimg.cc/3xrJrRhR/Clusteres.png"
                                alt="Vista previa del mapa de interconexión de clústeres"
                                className="w-full object-cover filter blur-sm group-hover:blur-none transition-all duration-300 ease-in-out"
                            />
                        </a>
                    </div>
                    <p className="font-helvetica text-sm text-gray-500 mt-4">
                        Nota: Las líneas de interconexión se actualizan a medida que se publican nuevos proyectos y artículos.
                    </p>
                </div>
            </SectionWrapper>
        </>
    );
};


const ClustersPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const selectedCluster = clusters.find(c => c.slug === slug);

  if (selectedCluster) {
    return <ClusterDetail cluster={selectedCluster} />;
  }

  return <ClustersList />;
};

export default ClustersPage;
