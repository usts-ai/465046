import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { testimonials } from '../data/mockData';

const TestimonialSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('testimonials');
      if (!element) return;
      
      const rect = element.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight * 0.8;
      
      if (isVisible) {
        controls.start('visible');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [controls]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const slideVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      x: -50,
      transition: {
        duration: 0.5,
        ease: "easeIn"
      }
    }
  };

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4"
            variants={itemVariants}
          >
            Ce que disent nos <span className="text-[#00AEEF]">clients</span>
          </motion.h2>
          <motion.p
            className="text-gray-700 text-lg md:text-xl"
            variants={itemVariants}
          >
            Découvrez comment notre assistant juridique aide les dirigeants d'entreprise au quotidien.
          </motion.p>
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <div className="relative">
            <div className="absolute -top-10 -left-10 md:-left-20 w-40 h-40 bg-[#00AEEF] opacity-5 rounded-full"></div>
            <div className="absolute -bottom-10 -right-10 md:-right-20 w-64 h-64 bg-[#002D62] opacity-5 rounded-full"></div>
            
            <motion.div
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative z-10"
              variants={slideVariants}
              key={currentIndex}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="flex flex-col md:flex-row items-center">
                <div className="mb-6 md:mb-0 md:mr-10">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#00AEEF]/20">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-[#00AEEF] text-4xl mb-4">"</div>
                  <p className="text-lg md:text-xl text-gray-700 italic mb-6">
                    {testimonials[currentIndex].content}
                  </p>
                  <div>
                    <h4 className="font-semibold text-[#002D62] text-lg">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-[#00AEEF]' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-24 bg-[#002D62] rounded-xl overflow-hidden shadow-xl max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.8 } }
          }}
        >
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Prêt à simplifier votre gestion juridique ?
              </h3>
              <p className="text-blue-100 mb-8">
                Rejoignez plus de 5000 dirigeants qui utilisent notre assistant juridique au quotidien pour sécuriser et développer leur activité.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <motion.button
                  className="bg-white text-[#002D62] py-3 px-8 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Essayer gratuitement
                </motion.button>
                <motion.button
                  className="bg-transparent text-white border-2 border-white py-3 px-8 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Demander une démo
                </motion.button>
              </div>
            </div>
            <div className="md:w-1/2 bg-[#001D42] p-8 md:p-12">
              <h4 className="text-xl font-semibold text-white mb-6">
                Inclus dans tous nos forfaits :
              </h4>
              <ul className="space-y-4">
                {[
                  "Accès illimité au ChatBot juridique",
                  "Génération de documents personnalisés",
                  "Veille juridique personnalisée",
                  "Alertes réglementaires pour votre secteur",
                  "Support client prioritaire"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-[#00AEEF] rounded-full p-1 mr-3 mt-1">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-blue-100">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex items-center">
                <div className="text-white">À partir de</div>
                <div className="ml-2 text-2xl font-bold text-white">49€<span className="text-blue-200 text-sm font-normal">/mois</span></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
