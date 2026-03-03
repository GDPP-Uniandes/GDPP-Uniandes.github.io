
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Linkedin, Mail } from 'lucide-react';

const navLinks = [
  { name: 'Inicio', path: '/' },
  { name: 'Quiénes somos', path: '/quienes-somos' },
  { name: 'Clústeres', path: '/clusters' },
  { name: 'Equipo', path: '/equipo' },
  { name: 'Proyectos', path: '/proyectos' },
  { name: 'Contacto', path: '/contacto' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeLinkStyle = {
    backgroundImage: 'linear-gradient(to top, #6ebcd5 50%, transparent 50%)',
    backgroundSize: '100% 200%',
    backgroundPosition: '0% 0%',
    transition: 'background-position 0.3s ease-in-out',
  };

  const logoGDPP = "https://i.postimg.cc/FzRHnL8J/Logo-1.jpg";
  const logoUniandes = "https://i.postimg.cc/JhN3RfnN/Uniandes-Logo-Negro.png";

  return (
    <header className="sticky top-0 bg-white shadow-md z-50">
      <div className="container mx-auto px-6 py-3 flex items-center">
        {/* Left Side: Logos */}
        <div className="flex-shrink-0">
          <NavLink to="/" className="flex items-center gap-4">
            <img src={logoGDPP} alt="GDPP Logo" className="h-12" />
            <span className="font-teko text-3xl font-bold text-carbon uppercase tracking-wider hidden sm:inline">GDPP</span>
            <span className="text-gray-300 text-3xl font-thin select-none">|</span>
            <img src={logoUniandes} alt="Universidad de los Andes Logo" className="h-10" />
          </NavLink>
        </div>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Right Side: Navigation & Mobile Toggle */}
        <div className="flex-shrink-0">
          <nav className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="font-helvetica text-carbon hover:text-blue-main transition-colors duration-300 whitespace-nowrap"
                style={({ isActive }) => (isActive ? activeLinkStyle : {})}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white py-4">
          <nav className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="font-helvetica text-carbon hover:text-blue-main transition-colors duration-300"
                style={({ isActive }) => (isActive ? activeLinkStyle : {})}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
    return (
        <footer className="bg-carbon text-white">
            <div className="container mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="text-center md:text-left mb-4 md:mb-0">
                        <p className="font-teko text-2xl uppercase">GDPP</p>
                        <p className="font-helvetica text-sm font-light">Grupo de Diseño de Productos y Procesos</p>
                        <p className="font-helvetica text-sm font-light mt-1">© {new Date().getFullYear()} Universidad de los Andes. Todos los derechos reservados.</p>
                    </div>
                    <div className="flex space-x-4">
                        <a href="https://www.linkedin.com/company/gdpp-uniandes/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-light transition-colors"><Linkedin size={24}/></a>
                        <a href="mailto:gdpp@uniandes.edu.co" className="text-white hover:text-blue-light transition-colors"><Mail size={24}/></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};