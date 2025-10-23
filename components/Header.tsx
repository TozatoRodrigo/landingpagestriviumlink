'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center"
          >
            <span className="text-2xl font-bold text-[#0F1C3F]">Strivium</span>
          </motion.div>

          {/* Desktop Menu */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="hidden md:flex items-center space-x-8"
          >
            <button
              onClick={() => scrollToSection('beneficios')}
              className="text-gray-700 hover:text-[#365DF0] transition-colors font-medium"
            >
              Benefícios
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="text-gray-700 hover:text-[#365DF0] transition-colors font-medium"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('assinar')}
              className="text-gray-700 hover:text-[#365DF0] transition-colors font-medium"
            >
              Preços
            </button>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="hidden md:block"
          >
            <Button
              onClick={() => scrollToSection('assinar')}
              className="bg-[#365DF0] hover:bg-[#0F1C3F] text-white rounded-full px-6 py-3 font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Assinar por R$19,99
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#0F1C3F]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-6 space-y-4 border-t border-gray-100"
          >
            <button
              onClick={() => scrollToSection('beneficios')}
              className="block w-full text-left text-gray-700 hover:text-[#365DF0] transition py-2 font-medium"
            >
              Benefícios
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="block w-full text-left text-gray-700 hover:text-[#365DF0] transition py-2 font-medium"
            >
              Como Funciona
            </button>
            <button
              onClick={() => scrollToSection('assinar')}
              className="block w-full text-left text-gray-700 hover:text-[#365DF0] transition py-2 font-medium"
            >
              Preços
            </button>
            <Button
              onClick={() => scrollToSection('assinar')}
              className="w-full bg-[#365DF0] hover:bg-[#0F1C3F] text-white rounded-full px-6 py-3 font-semibold shadow-md transition mt-4"
            >
              Assinar por R$19,99
            </Button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
