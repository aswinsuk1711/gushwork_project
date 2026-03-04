import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <footer style={{ textAlign: 'center', padding: '20px', backgroundColor: '#000', color: '#555' }}>
        &copy; {new Date().getFullYear()} INDUSCORP. All Rights Reserved.
      </footer>
    </>
  );
}

export default App;
