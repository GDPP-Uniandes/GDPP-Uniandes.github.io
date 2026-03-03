
import React from 'react';
import { SectionWrapper } from '../components/ui';
import { MapPin, Phone, Mail, Linkedin } from 'lucide-react';

const ContactPage: React.FC = () => {
    return (
        <>
            <div className="bg-blue-main text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="font-teko text-5xl uppercase">Contacto</h1>
                    <p className="font-helvetica font-light text-lg mt-2 max-w-3xl mx-auto">
                        Estamos listos para colaborar. Contáctenos para explorar oportunidades de investigación, desarrollo y consultoría.
                    </p>
                </div>
            </div>
            <SectionWrapper>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-gray-50 p-8 rounded-lg">
                        <h2 className="font-teko text-3xl uppercase text-carbon mb-6">Información Institucional</h2>
                        
                        <div className="flex items-start space-x-4 mb-6">
                            <MapPin className="text-blue-main mt-1" size={24} />
                            <div>
                                <h3 className="font-helvetica font-semibold text-carbon">Dirección</h3>
                                <p className="font-helvetica font-light text-gray-700">Departamento de Ingeniería Química y de Alimentos</p>
                                <p className="font-helvetica font-light text-gray-700">Universidad de los Andes - Colombia</p>
                                <p className="font-helvetica font-light text-gray-700">Edificio Mario Laserna</p>
                                <p className="font-helvetica font-light text-gray-700">Cra. 1 Este No. 19A - 40, Bogotá</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4 mb-6">
                            <Phone className="text-blue-main mt-1" size={24} />
                            <div>
                                <h3 className="font-helvetica font-semibold text-carbon">Teléfono</h3>
                                <p className="font-helvetica font-light text-gray-700">Tel.: [571] 339 49 49 Ext. 3098</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4 mb-6">
                            <Mail className="text-blue-main mt-1" size={24} />
                            <div>
                                <h3 className="font-helvetica font-semibold text-carbon">Correo Electrónico</h3>
                                <a href="mailto:gdpp@uniandes.edu.co" className="font-helvetica font-light text-blue-main hover:underline">
                                    gdpp@uniandes.edu.co
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <Linkedin className="text-blue-main mt-1" size={24} />
                            <div>
                                <h3 className="font-helvetica font-semibold text-carbon">Redes Sociales</h3>
                                <a href="https://www.linkedin.com/company/gdpp-uniandes/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="font-helvetica font-light text-blue-main hover:underline">
                                    GDPP en LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>

                    <div>
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.971578334415!2d-74.0658393857368!3d4.600645943801246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f999f8b9d4c79%3A0x13c3f87556a3503a!2sEdificio%20Mario%20Laserna%20-%20Universidad%20de%20los%20Andes!5e0!3m2!1ses-419!2sco!4v1695412841444!5m2!1ses-419!2sco" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0, minHeight: '400px', borderRadius: '8px' }}
                            allowFullScreen={true}
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
};

export default ContactPage;
