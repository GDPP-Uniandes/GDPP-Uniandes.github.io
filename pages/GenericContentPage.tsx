
import React, { useState, useMemo, useEffect } from 'react';
import { SectionWrapper, Card } from '../components/ui';
import { fullProjects, clusters } from '../data';
import type { Project } from '../types';
import { Link } from 'react-router-dom';

const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState(6); // Initial number of projects to display
  
  const clusterFilters = useMemo(() => ['all', ...clusters.map(c => c.slug)], []);
  
  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return fullProjects;
    return fullProjects.filter(item => item.clusterSlugs.includes(activeFilter));
  }, [activeFilter]);

  // Reset visible count when filter changes
  useEffect(() => {
    setVisibleCount(6);
  }, [activeFilter]);

  const handleShowMore = () => {
    setVisibleCount(prevCount => prevCount + 10);
  };

  const visibleProjects = useMemo(() => filteredItems.slice(0, visibleCount), [filteredItems, visibleCount]);

  return (
    <>
      <div className="bg-blue-main text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-teko text-5xl uppercase">Proyectos</h1>
          <p className="font-helvetica font-light text-lg mt-2 max-w-3xl mx-auto">Casos de éxito que demuestran el impacto de nuestra investigación aplicada en la industria.</p>
        </div>
      </div>
      
      <SectionWrapper>
        <div className="flex justify-center flex-wrap gap-2 mb-12">
            <button
              onClick={() => setActiveFilter('all')}
              className={`font-helvetica px-4 py-2 rounded-full text-sm transition-colors duration-300 ${
                activeFilter === 'all' 
                  ? 'bg-blue-main text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Todos los Clústeres
            </button>
            {clusters.map(cluster => (
              <button
                key={cluster.slug}
                onClick={() => setActiveFilter(cluster.slug)}
                className={`font-helvetica px-4 py-2 rounded-full text-sm transition-colors duration-300 ${
                  activeFilter === cluster.slug 
                    ? 'bg-blue-main text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {cluster.name}
              </button>
            ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map(item => {
            return (
              <Card
                key={item.slug}
                title={item.title}
                subtitle={`Año: ${item.year}`}
                imageUrl={`https://picsum.photos/seed/${item.slug}/800/600`}
                link={`/proyectos/${item.slug}`}
              >
                <p className="line-clamp-3 font-light text-gray-700">{item.summary}</p>
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {item.clusterSlugs.map(slug => {
                      const clusterInfo = clusters.find(c => c.slug === slug);
                      // Do not render a badge if cluster is not found or is N/A
                      if (!clusterInfo || clusterInfo.slug === 'N/A') return null;
                      return (
                        <span key={slug} className="inline-block bg-blue-light/20 text-blue-main text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                          {clusterInfo.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        {visibleCount < filteredItems.length && (
            <div className="text-center mt-12">
                <button
                    onClick={handleShowMore}
                    className="bg-blue-main hover:bg-blue-medium text-white font-helvetica py-3 px-8 rounded-full transition-colors duration-300 text-lg"
                >
                    Ver más
                </button>
            </div>
        )}
        
        {filteredItems.length === 0 && (
            <div className="text-center col-span-full py-12">
                <p className="font-helvetica text-lg text-gray-600">No se encontraron proyectos para el clúster seleccionado.</p>
            </div>
        )}
      </SectionWrapper>
    </>
  );
};

export default ProjectsPage;
