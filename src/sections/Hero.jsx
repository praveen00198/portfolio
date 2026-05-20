import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-accent-success/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-accent font-semibold tracking-wide uppercase mb-2">
              Full-Stack Developer
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-success">Scalable</span> <br />
              Digital Experiences.
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
              Pre-final year CS student specializing in robust Node.js backends and
              highly interactive React frontends. Focused on clean architecture and
              professional UI/UX.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-lg font-bold flex items-center gap-2 transition-all group shadow-lg shadow-accent/25"
            >
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center gap-4 ml-0 sm:ml-4">
              <a href="#" className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all">
                <Github size={24} />
              </a>
              <a href="#" className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all">
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
