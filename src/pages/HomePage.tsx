import React, { useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureSection from '../components/FeatureSection';
import ChatBotDemo from '../components/ChatBotDemo';
import DocumentGeneration from '../components/DocumentGeneration';
import NewsSection from '../components/NewsSection';
import TestimonialSection from '../components/TestimonialSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FeatureSection />
      <div className="relative z-10">
        <ChatBotDemo />
      </div>
      <DocumentGeneration />
      <NewsSection />
      <TestimonialSection />
      <Footer />
    </div>
  );
};

export default HomePage;
