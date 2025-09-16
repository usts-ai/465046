import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { features } from '../data/mockData';

const FeatureSection: React.FC = () => {
  const controls = useAnimation();
  
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('features');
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
        staggerChildren: 0.3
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
  
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2 + index * 0.1
      }
    })
  };
  
  return (
    <section id="features" className="py-16 md:py-24 bg-gray-50">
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
            Des fonctionnalités juridiques <span className="text-[#00AEEF]">intelligentes</span>
          </motion.h2>
          <motion.p 
            className="text-gray-700 text-lg md:text-xl"
            variants={itemVariants}
          >
            Notre plateforme vous accompagne dans toutes vos démarches juridiques grâce à des outils innovants pilotés par l'intelligence artificielle.
          </motion.p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 md:p-8 relative overflow-hidden"
              initial="hidden"
              custom={index}
              animate={controls}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="mb-6">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl md:text-2xl font-semibold text-[#002D62] mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#00AEEF] opacity-5 rounded-full"></div>
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-[#002D62] opacity-5 rounded-full"></div>
              
              <motion.div
                className="mt-4 text-[#00AEEF] font-medium flex items-center"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span>En savoir plus</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 ml-1" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 0.8, duration: 0.8 } }
          }}
        >
          <motion.button
            className="bg-[#002D62] hover:bg-[#00AEEF] text-white py-3 px-8 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Découvrir toutes nos fonctionnalités
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureSection;
