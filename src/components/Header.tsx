import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        staggerChildren: 0.1,
        duration: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.07,
        delayChildren: 0.2
      }
    }
  };

  const mobileItemVariants = {
    closed: { opacity: 0, x: -10 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="text-2xl font-bold text-[#002D62]">
              <span className="mr-1">Mon</span>
              <span className="text-[#00AEEF]">Assistant</span>
              <span className="ml-1">Juridique</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.nav 
            className="hidden md:flex space-x-8"
            initial="hidden"
            animate="visible"
            variants={navVariants}
          >
            <motion.a 
              href="#" 
              className="text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={itemVariants}
            >
              Accueil
            </motion.a>
            <motion.a 
              href="#features" 
              className="text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={itemVariants}
            >
              Fonctionnalités
            </motion.a>
            <motion.a 
              href="#chatbot" 
              className="text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={itemVariants}
            >
              ChatBot
            </motion.a>
            <motion.a 
              href="#documents" 
              className="text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={itemVariants}
            >
              Documents
            </motion.a>
            <motion.a 
              href="#actualites" 
              className="text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={itemVariants}
            >
              Actualités
            </motion.a>
          </motion.nav>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden md:flex bg-[#002D62] hover:bg-[#00AEEF] text-white px-6 py-2 rounded-md font-medium transition-colors"
          >
            Essayer gratuitement
          </motion.button>

          {/* Mobile menu button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="md:hidden text-[#002D62]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Mobile menu */}
        <motion.div
          className="md:hidden overflow-hidden"
          animate={mobileMenuOpen ? "open" : "closed"}
          variants={mobileMenuVariants}
          initial="closed"
        >
          <div className="py-4 space-y-4">
            <motion.a 
              href="#" 
              className="block text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={mobileItemVariants}
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </motion.a>
            <motion.a 
              href="#features" 
              className="block text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={mobileItemVariants}
              onClick={() => setMobileMenuOpen(false)}
            >
              Fonctionnalités
            </motion.a>
            <motion.a 
              href="#chatbot" 
              className="block text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={mobileItemVariants}
              onClick={() => setMobileMenuOpen(false)}
            >
              ChatBot
            </motion.a>
            <motion.a 
              href="#documents" 
              className="block text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={mobileItemVariants}
              onClick={() => setMobileMenuOpen(false)}
            >
              Documents
            </motion.a>
            <motion.a 
              href="#actualites" 
              className="block text-[#002D62] hover:text-[#00AEEF] font-medium transition-colors"
              variants={mobileItemVariants}
              onClick={() => setMobileMenuOpen(false)}
            >
              Actualités
            </motion.a>
            <motion.button
              className="bg-[#002D62] hover:bg-[#00AEEF] text-white px-6 py-2 rounded-md font-medium transition-colors w-full"
              variants={mobileItemVariants}
            >
              Essayer gratuitement
            </motion.button>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
