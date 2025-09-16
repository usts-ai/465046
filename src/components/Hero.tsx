import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Hero: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start('visible');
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

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.3
      }
    }
  };

  const gradientVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 0.7,
      transition: {
        duration: 2,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <motion.div 
        className="absolute inset-0 z-0 bg-gradient-to-b from-blue-50 to-white"
        initial="hidden"
        animate="visible"
        variants={gradientVariants}
      ></motion.div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center">
          <motion.div 
            className="w-full lg:w-1/2 mt-12 lg:mt-0 lg:pr-12"
            initial="hidden"
            animate={controls}
            variants={containerVariants}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#002D62] leading-tight"
              variants={itemVariants}
            >
              Votre assistant juridique <span className="text-[#00AEEF]">intelligent</span> et <span className="text-[#00AEEF]">personnalisé</span>
            </motion.h1>
            <motion.p 
              className="mt-6 text-lg md:text-xl text-gray-700 max-w-lg"
              variants={itemVariants}
            >
              Simplifiez vos démarches juridiques grâce à notre plateforme alimentée par l'intelligence artificielle. Obtenez des réponses précises, suivez l'actualité juridique et générez des documents en quelques clics.
            </motion.p>
            <motion.div 
              className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
              variants={itemVariants}
            >
              <motion.button 
                className="bg-[#002D62] hover:bg-[#001D42] text-white py-3 px-8 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Démarrer gratuitement
              </motion.button>
              <motion.button 
                className="bg-white text-[#002D62] border-2 border-[#002D62] py-3 px-8 rounded-lg font-semibold transition-colors hover:bg-gray-50"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Voir la démonstration
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-10 flex items-center"
              variants={itemVariants}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-${1570295999919 + i * 10000}-b4a0645fb607?ixlib=rb-1.2.1&auto=format&fit=crop&w=80&q=80`} 
                      alt={`User ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="ml-4">
                <div className="font-semibold text-[#002D62]">+5000 dirigeants</div>
                <div className="text-sm text-gray-600">nous font confiance</div>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="w-full lg:w-1/2"
            initial="hidden"
            animate="visible"
            variants={imageVariants}
          >
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#00AEEF] opacity-10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#002D62] opacity-10 rounded-full blur-3xl"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1581091226033-c6e0f6f2f4cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Assistant juridique en action"
                className="rounded-xl shadow-2xl relative z-10 w-full object-cover"
              />
              
              <motion.div 
                className="absolute top-5 -left-10 md:-left-16 bg-white p-4 rounded-lg shadow-lg z-20"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-xl">✓</span>
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-medium text-gray-800">Réponse instantanée</div>
                    <div className="text-xs text-gray-500">en moins de 5 secondes</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute bottom-5 -right-10 md:-right-16 bg-white p-4 rounded-lg shadow-lg z-20"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-[#002D62] text-xl">📄</span>
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-medium text-gray-800">Documents conformes</div>
                    <div className="text-xs text-gray-500">à jour avec la législation</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
