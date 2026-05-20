import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import ProjectShowcase from './sections/ProjectShowcase';

function App() {
  return (
    <div className="bg-primary min-h-screen selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProjectShowcase />

        {/* About Section Placeholder */}
        <section id="about" className="py-24 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-8">About Me</h2>
            <p className="text-slate-400 max-w-3xl mx-auto">
              I am a passionate software engineer focused on building impactful digital products.
              My expertise lies in developing robust backend systems and creating intuitive frontend experiences.
            </p>
          </div>
        </section>

        {/* Contact Section Placeholder */}
        <section id="contact" className="py-24 bg-primary-light/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
            <p className="text-slate-400 mb-8">Currently looking for new opportunities and collaborations.</p>
            <a
              href="mailto:contact@praveen.dev"
              className="px-8 py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
            >
              Email Me
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-800 bg-primary text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Praveen Patel. Built with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;
