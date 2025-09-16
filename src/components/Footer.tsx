import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <footer className="bg-[#002D62] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-1">Mon</span>
              <span className="text-[#00AEEF]">Assistant</span>
              <span className="ml-1">Juridique</span>
            </h3>
            <p className="text-blue-100 mb-6">
              Votre partenaire juridique intelligent pour sécuriser et développer votre entreprise en toute sérénité.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map(platform => (
                <motion.a
                  key={platform}
                  href="#"
                  className="bg-white/10 hover:bg-[#00AEEF] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d={
                        platform === 'facebook' 
                          ? "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" 
                          : platform === 'twitter'
                          ? "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"
                          : platform === 'instagram'
                          ? "M12 2H8a6 6 0 00-6 6v12a2 2 0 002 2h16a2 2 0 002-2V8a6 6 0 00-6-6h-4z M12 15a3 3 0 100-6 3 3 0 000 6z M17.5 6.5a1 1 0 100-2 1 1 0 000 2z"
                          : "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z"
                      }
                    />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold mb-6">Nos services</h4>
            <ul className="space-y-4">
              {[
                'ChatBot juridique',
                'Génération de documents',
                'Veille juridique',
                'Alertes personnalisées',
                'Conseils aux entreprises'
              ].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <a href="#" className="text-blue-100 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold mb-6">Informations</h4>
            <ul className="space-y-4">
              {[
                'À propos de nous',
                'Notre équipe',
                'Blog juridique',
                'Témoignages',
                'Nous contacter'
              ].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <a href="#" className="text-blue-100 hover:text-white transition-colors">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold mb-6">Newsletter juridique</h4>
            <p className="text-blue-100 mb-4">
              Recevez nos conseils juridiques et actualités pour dirigeants d'entreprise.
            </p>
            <form className="mb-4">
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="px-4 py-3 bg-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00AEEF] text-white placeholder-blue-200"
                />
                <motion.button
                  type="submit"
                  className="bg-[#00AEEF] hover:bg-[#0095D5] px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  S'inscrire
                </motion.button>
              </div>
            </form>
            <p className="text-xs text-blue-200">
              En vous inscrivant, vous acceptez notre politique de confidentialité et de recevoir nos communications par email.
            </p>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="pt-8 border-t border-blue-800 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0.5, duration: 0.8 } }}
          viewport={{ once: true }}
        >
          <div className="mb-4 md:mb-0 text-blue-200 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Mon Assistant Juridique. Tous droits réservés.
          </div>
          <div className="flex flex-wrap justify-center space-x-4 text-sm text-blue-200">
            <a href="#" className="hover:text-white transition-colors mb-2 md:mb-0">Mentions légales</a>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors mb-2 md:mb-0">Politique de confidentialité</a>
            <span className="hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">Conditions générales</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
