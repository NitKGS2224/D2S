import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Stats from './components/Stats';
import Services from './components/Services';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import './App.css';

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Stats />
        <Services />
      </main>
      <Footer />
    </>
  );
}
