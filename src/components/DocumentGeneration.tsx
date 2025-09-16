import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { legalDocuments } from '../data/mockData';

const DocumentGeneration: React.FC = () => {
  const controls = useAnimation();
  
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('documents');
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
  
  const containerVariants = {
    hidden: {},
    visible: {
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
  
  const documentVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (index: number) => ({ 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.2 + index * 0.1,
        ease: "easeOut"
      }
    })
  };
  
  return (
    <section id="documents" className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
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
            Créez vos <span className="text-[#00AEEF]">documents juridiques</span> en quelques clics
          </motion.h2>
          <motion.p 
            className="text-gray-700 text-lg md:text-xl"
            variants={itemVariants}
          >
            Notre plateforme vous permet de générer rapidement des documents juridiques personnalisés et conformes à la législation en vigueur.
          </motion.p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {legalDocuments.map((doc, index) => (
            <motion.div
              key={doc.id}
              className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
              initial="hidden"
              custom={index}
              animate={controls}
              variants={documentVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#00AEEF] opacity-10 rounded-full"></div>
              <div className="text-4xl mb-4">{doc.icon}</div>
              <h3 className="text-xl font-semibold text-[#002D62] mb-2">{doc.title}</h3>
              <p className="text-gray-600 mb-6">{doc.description}</p>
              <div className="mt-auto">
                <motion.button
                  className="text-[#00AEEF] font-medium flex items-center"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span>Générer</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 ml-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-16 bg-[#002D62] rounded-xl p-6 md:p-10 max-w-5xl mx-auto"
          initial={{ opacity: 0 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.8 } }
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-6">
              <h3 className="text-2xl font-semibold text-white mb-2">Besoin d'un document personnalisé ?</h3>
              <p className="text-blue-100">
                Notre système peut générer des documents sur mesure adaptés à vos besoins spécifiques.
              </p>
            </div>
            <motion.button
              className="bg-white text-[#002D62] py-3 px-8 rounded-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Demander un document personnalisé
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div
          className="mt-16 p-8 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 0.8, duration: 0.8 } }
          }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="mb-8 md:mb-0 md:mr-10 md:w-1/2">
              <h3 className="text-2xl font-semibold text-[#002D62] mb-4">Comment ça marche ?</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="bg-[#00AEEF] rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Sélectionnez</span> 
                    <span className="text-gray-600"> le type de document dont vous avez besoin</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#00AEEF] rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Remplissez</span> 
                    <span className="text-gray-600"> les informations requises dans le formulaire</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#00AEEF] rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Prévisualisez</span> 
                    <span className="text-gray-600"> votre document avant génération finale</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#00AEEF] rounded-full p-1 mr-3 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Téléchargez</span> 
                    <span className="text-gray-600"> votre document prêt à l'emploi (PDF, Word, etc.)</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="md:w-1/2">
              <motion.div 
                className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100"
                whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.3 }}
              >
                <div className="border-b border-gray-200 pb-4 mb-4">
                  <div className="flex items-center">
                    <div className="text-2xl mr-3">📄</div>
                    <h4 className="text-lg font-semibold text-[#002D62]">Aperçu d'un document généré</h4>
                  </div>
                </div>
                <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg mb-4">
                  <div className="text-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="mt-2">Prévisualisation du document</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <motion.button
                    className="bg-[#002D62] text-white py-2 px-6 rounded-lg font-medium hover:bg-[#00AEEF] transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Télécharger
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DocumentGeneration;
