import React, { useEffect } from 'react';
import './App.css';
import HomePage from './pages/HomePage';

// Import Tailwind CSS from CDN - it is already configured in the project
// Framer Motion is imported via npm package

function App() {
  useEffect(() => {
    // Add scroll smooth behavior for anchor links
    const handleClick = function(this: HTMLAnchorElement, e: Event) {
      e.preventDefault();
      const href = this.getAttribute('href') || '';
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    };

    // Add event listeners
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleClick);
    });

    // Clean up event listeners
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleClick);
      });
    };
  }, []);

  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;
