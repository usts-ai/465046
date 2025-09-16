import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { chatMessages } from '../data/mockData';

interface Message {
  id: number;
  type: 'user' | 'bot';
  message: string;
  timestamp: string;
}

const ChatBotDemo: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  
  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('chatbot');
      if (!element) return;
      
      const rect = element.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight * 0.8;
      
      if (isVisible) {
        controls.start('visible');
        
        // Start loading chat messages with a delay
        setTimeout(() => {
          loadChatHistory();
        }, 800);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [controls]);
  
  const loadChatHistory = async () => {
    // Simulate loading chat history with delays for a more realistic typing effect
    for (let i = 0; i < chatMessages.length; i++) {
      await new Promise(resolve => {
        setTimeout(() => {
          setMessages(prev => [...prev, chatMessages[i]]);
          resolve(null);
        }, i % 2 === 0 ? 300 : 1200); // Shorter delay for user, longer for bot
      });
      
      if (chatMessages[i].type === 'bot') {
        setIsTyping(true);
        await new Promise(resolve => setTimeout(resolve, 700)); // Show typing indicator
        setIsTyping(false);
      }
    }
  };
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    const newUserMessage = {
      id: messages.length + 1,
      type: 'user' as const,
      message: inputValue,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInputValue('');
    
    // Simulate bot typing
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsTyping(false);
    
    const newBotMessage = {
      id: messages.length + 2,
      type: 'bot' as const,
      message: "Je vous remercie pour votre question. En tant qu'assistant juridique IA, je peux vous fournir des informations générales, mais pour un conseil juridique spécifique adapté à votre situation, je vous recommande de consulter un avocat. Puis-je vous aider sur un autre sujet ?",
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };
    
    setMessages(prev => [...prev, newBotMessage]);
  };
  
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };
  
  const messageVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.4
      }
    }
  };
  
  return (
    <section id="chatbot" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#002D62] mb-4">
            Votre <span className="text-[#00AEEF]">assistant juridique</span> disponible 24/7
          </h2>
          <p className="text-gray-700 text-lg md:text-xl">
            Posez vos questions juridiques à notre ChatBot intelligent et obtenez des réponses précises instantanément.
          </p>
        </motion.div>
        
        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <div className="bg-[#002D62] text-white py-4 px-6">
            <div className="flex items-center">
              <div className="rounded-full bg-[#00AEEF] p-2 mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold">Assistant Juridique IA</h3>
            </div>
          </div>
          
          <div className="h-96 overflow-y-auto p-6 bg-gray-50">
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                className={`mb-4 flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                initial="hidden"
                animate="visible"
                variants={messageVariants}
              >
                <div 
                  className={`max-w-xs md:max-w-md rounded-2xl p-4 ${
                    message.type === 'user' 
                      ? 'bg-[#002D62] text-white rounded-tr-none' 
                      : 'bg-white shadow-md rounded-tl-none'
                  }`}
                >
                  <div className="text-sm">{message.message}</div>
                  <div className={`text-xs mt-1 ${message.type === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                    {message.timestamp}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                className="mb-4 flex justify-start"
                initial="hidden"
                animate="visible"
                variants={messageVariants}
              >
                <div className="bg-white rounded-2xl rounded-tl-none shadow-md p-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '600ms' }}></div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          <div className="p-4 border-t">
            <form onSubmit={handleSubmit} className="flex">
              <input
                type="text"
                placeholder="Posez votre question juridique ici..."
                className="flex-1 border border-gray-300 rounded-l-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#00AEEF] focus:border-transparent"
                value={inputValue}
                onChange={handleInputChange}
              />
              <button
                type="submit"
                className="bg-[#00AEEF] hover:bg-[#0095D5] text-white rounded-r-lg px-6 font-medium transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </form>
          </div>
        </motion.div>
        
        <motion.div
          className="mt-10 bg-blue-50 rounded-xl p-6 md:p-8 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { delay: 0.5, duration: 0.8 }
            }
          }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="mb-6 md:mb-0 md:mr-8">
              <div className="w-16 h-16 bg-[#00AEEF] bg-opacity-20 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#00AEEF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#002D62] mb-2">Confidentialité et sécurité</h3>
              <p className="text-gray-700">
                Toutes vos conversations avec notre assistant juridique sont sécurisées et confidentielles. Nous ne conservons vos données que pendant la durée nécessaire pour vous fournir nos services, conformément à notre politique de confidentialité.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChatBotDemo;
