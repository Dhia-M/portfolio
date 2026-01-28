import React from 'react';
import ScrollProgress from './components/ScrollProgress';
import Hero from './sections/Hero';
import About from './sections/About';
import Timeline from './sections/Timeline';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import CTF from './sections/CTF';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
    return (
        <div className="App">
            <ScrollProgress />
            <Hero />
            <About />
            <Timeline />
            <Skills />
            <Projects />
            <CTF />
            <Certificates />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
