
import React, { useState } from 'react';
import { director, teamMembers, graduateAssistants } from '../data';
import { SectionWrapper, Card } from '../components/ui';

const TeamPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'current' | 'alumni'>('current');

  // Filter assistants based on status. Treat undefined status as 'Activo'
  const currentAssistants = graduateAssistants.filter(m => !m.status || m.status === 'Activo');
  const alumniAssistants = graduateAssistants.filter(m => m.status === 'Inactivo');

  const displayedAssistants = activeTab === 'current' ? currentAssistants : alumniAssistants;

  return (
    <>
      <div className="bg-blue-main text-white py-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-teko text-5xl uppercase">Nuestro Equipo</h1>
          <p className="font-helvetica font-light text-lg mt-2 max-w-3xl mx-auto">
            Un grupo multidisciplinario de expertos comprometidos con la innovación y la excelencia.
          </p>
        </div>
      </div>

      <SectionWrapper>
        <h2 className="font-teko text-4xl text-center uppercase text-carbon">Director del Grupo</h2>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-12">
            <div className="w-full sm:w-2/3 md:w-1/3 lg:w-1/4 flex-shrink-0">
                <Card 
                  key={director.name} 
                  title={director.name} 
                  subtitle="Director, GDPP" 
                  imageUrl={director.imageUrl}
                  link={director.link}
                  imagePosition={director.imagePosition}
                />
            </div>
            <div className="md:w-1/2 lg:w-1/3 relative text-center md:text-left">
              <span className="absolute -top-4 -left-4 font-teko text-8xl text-blue-light opacity-50 select-none">“</span>
              <p className="font-helvetica text-xl font-light italic text-gray-700 leading-relaxed z-10 relative">
                Lideramos la transformación de la industria a través de la ciencia aplicada y la colaboración estratégica.
              </p>
              <span className="absolute -bottom-8 -right-4 font-teko text-8xl text-blue-light opacity-50 select-none">”</span>
            </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gray-50">
        <h2 className="font-teko text-4xl text-center uppercase text-carbon">Profesores e Investigadores</h2>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamMembers.map(member => (
            <Card 
              key={member.name} 
              title={member.name} 
              subtitle={member.role} 
              imageUrl={member.imageUrl}
              link={member.link}
              imagePosition={member.imagePosition}
            />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <h2 className="font-teko text-4xl text-center uppercase text-carbon">Asistentes Graduados</h2>
        
        {/* Toggle Buttons */}
        <div className="flex justify-center mt-8 mb-12">
            <div className="bg-gray-100 p-1 rounded-full inline-flex">
                <button
                    onClick={() => setActiveTab('current')}
                    className={`px-6 py-2 rounded-full font-helvetica text-sm transition-all duration-300 ${
                        activeTab === 'current'
                            ? 'bg-blue-main text-white shadow-sm'
                            : 'text-gray-600 hover:text-blue-main'
                    }`}
                >
                    Miembros Actuales
                </button>
                <button
                    onClick={() => setActiveTab('alumni')}
                    className={`px-6 py-2 rounded-full font-helvetica text-sm transition-all duration-300 ${
                        activeTab === 'alumni'
                            ? 'bg-blue-main text-white shadow-sm'
                            : 'text-gray-600 hover:text-blue-main'
                    }`}
                >
                    Antiguos Miembros
                </button>
            </div>
        </div>

        {displayedAssistants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {displayedAssistants.map(member => (
                <Card 
                key={member.name} 
                title={member.name} 
                subtitle={member.role}
                imageUrl={member.imageUrl}
                link={member.link}
                />
            ))}
            </div>
        ) : (
            <div className="text-center py-12">
                <p className="font-helvetica text-lg text-gray-500 font-light italic">
                    No hay información disponible para esta categoría en este momento.
                </p>
            </div>
        )}
      </SectionWrapper>
    </>
  );
};

export default TeamPage;
