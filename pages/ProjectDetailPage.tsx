
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { fullProjects, clusters } from '../data';
import { SectionWrapper } from '../components/ui';
import { ArrowLeft, Calendar, Users, FlaskConical, Building, Globe, UserCheck, UserPlus } from 'lucide-react';

const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = fullProjects.find(p => p.slug === slug);

  if (!project) {
    return (
      <SectionWrapper>
        <div className="text-center">
          <h1 className="font-teko text-4xl text-carbon">Proyecto no encontrado</h1>
          <p className="font-helvetica mt-4">El proyecto que buscas no existe o ha sido movido.</p>
          <Link to="/proyectos" className="mt-8 inline-block bg-blue-main hover:bg-blue-medium text-white font-helvetica py-3 px-8 rounded-full transition-colors duration-300 text-lg">
            Ver todos los proyectos
          </Link>
        </div>
      </SectionWrapper>
    );
  }

  const DetailItem: React.FC<{ icon: React.ReactNode; label: string; children: React.ReactNode }> = ({ icon, label, children }) => (
    <div className="flex items-start space-x-4">
      <div className="text-blue-main mt-1">{icon}</div>
      <div>
        <h3 className="font-helvetica font-semibold text-carbon">{label}</h3>
        <div className="font-helvetica font-light text-gray-700">{children}</div>
      </div>
    </div>
  );

  const coInvestigatorsList = project.coInvestigators.filter(name => name && name.toUpperCase() !== 'N/A');

  return (
    <>
      <div className="bg-gray-50 py-8">
          <div className="container mx-auto px-6">
              <Link to="/proyectos" className="flex items-center text-blue-main hover:underline font-helvetica">
                  <ArrowLeft size={18} className="mr-2" /> Volver a todos los proyectos
              </Link>
          </div>
      </div>
      <div className="bg-blue-main text-white py-12">
        <div className="container mx-auto px-6">
            <h1 className="font-teko text-4xl md:text-5xl uppercase leading-tight">{project.title}</h1>
        </div>
      </div>

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="font-teko text-3xl uppercase text-carbon">Resumen del Proyecto</h2>
            <p className="font-helvetica font-light text-lg text-gray-700 mt-4 leading-relaxed whitespace-pre-wrap">{project.summary}</p>
          </div>
          <div className="space-y-6 bg-gray-50 p-6 rounded-lg">
            <h2 className="font-teko text-3xl uppercase text-carbon border-b pb-2 mb-4">Detalles</h2>
            <DetailItem icon={<Calendar size={20} />} label="Año">
              <p>{project.year}</p>
            </DetailItem>
             <DetailItem icon={<Building size={20} />} label="Tipo de Colaboración">
              <span className={`px-2 py-0.5 text-sm rounded-full ${project.type === 'Interno' ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'}`}>
                {project.type}
              </span>
            </DetailItem>
            <DetailItem icon={<Globe size={20} />} label="Ámbito">
               <span className={`px-2 py-0.5 text-sm rounded-full ${project.scope === 'Público' ? 'bg-sky-100 text-sky-800' : project.scope === 'Privado' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'}`}>
                {project.scope}
              </span>
            </DetailItem>
            <DetailItem icon={<FlaskConical size={20} />} label="Clúster(es) Asociado(s)">
              <div className="flex flex-wrap gap-2">
                {project.clusterSlugs.map(slug => {
                  const cluster = clusters.find(c => c.slug === slug);
                  return (
                    <Link key={slug} to={`/clusters/${slug}`} className="bg-blue-light/20 text-blue-main text-xs font-semibold px-2.5 py-0.5 rounded-full hover:bg-blue-light/40 transition-colors">
                      {cluster?.name || slug}
                    </Link>
                  );
                })}
              </div>
            </DetailItem>
          </div>
        </div>

        <div className="mt-16">
            <h2 className="font-teko text-3xl uppercase text-carbon">Equipo de Investigación</h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                    <DetailItem icon={<UserCheck size={20} />} label="Investigador Principal">
                       <p className="text-lg">{project.principalInvestigator || 'No especificado'}</p>
                    </DetailItem>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                     <DetailItem icon={<UserPlus size={20} />} label="Co-Investigadores">
                       {coInvestigatorsList.length > 0 ? (
                            <ul className="list-disc list-inside">
                                {coInvestigatorsList.map((name, index) => (
                                    <li key={index}>{name}</li>
                                ))}
                            </ul>
                       ) : <p>No hay co-investigadores listados.</p>}
                    </DetailItem>
                </div>
            </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default ProjectDetailPage;
