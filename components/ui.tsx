
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const useInView = (options: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]);

  return [ref, isInView] as const;
};

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, className = '', id }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  
  return (
    <section 
      id={id} 
      ref={ref}
      className={`py-16 md:py-24 container mx-auto px-6 transition-all duration-1000 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
    >
      {children}
    </section>
  );
};


interface CardProps {
    imageUrl: string;
    title: string;
    subtitle?: string;
    link?: string;
    children?: React.ReactNode;
    imagePosition?: string;
}

export const Card: React.FC<CardProps> = ({ imageUrl, title, subtitle, link, children, imagePosition }) => {
    const content = (
        <div className="group relative overflow-hidden rounded-lg shadow-lg bg-white h-full transform hover:-translate-y-2 transition-transform duration-300">
            <img 
              src={imageUrl} 
              alt={title} 
              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" 
              style={{ objectPosition: imagePosition || '0% 0%' }}
            />
            <div className="p-6">
                <h3 className="font-teko text-2xl uppercase text-carbon">{title}</h3>
                {subtitle && <p className="font-helvetica text-sm text-gray-600 font-light mt-1">{subtitle}</p>}
                {children && <div className="font-helvetica text-base font-light text-gray-700 mt-4">{children}</div>}
            </div>
            {link && (
              <div className="absolute top-4 right-4 bg-blue-main text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Plus size={20} />
              </div>
            )}
        </div>
    );
    
    return link ? <Link to={link}>{content}</Link> : content;
};


interface AccordionProps {
  items: { title: string; content: string }[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full space-y-2">
      {items.map((item, index) => (
        <div key={index} className="border-b border-gray-200">
          <button
            onClick={() => toggleItem(index)}
            className="w-full flex justify-between items-center py-4 text-left"
          >
            <span className="font-helvetica text-lg text-carbon">{item.title}</span>
            <ChevronDown
              className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-blue-main' : ''}`}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openIndex === index ? 'max-h-96' : 'max-h-0'
            }`}
          >
            <p className="p-4 pt-0 font-light text-gray-700">{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
