import React, { useState, useEffect } from 'react';
import { Code, Palette, Rocket, ArrowRight, Menu, X, Mail } from 'lucide-react';

export default function CodenceLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center border border-gray-700">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="white" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">CODENCE</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
            <a href="#divisions" className="text-gray-300 hover:text-white transition-colors">Divisions</a>
            <a href="#projects" className="text-gray-300 hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-800">
            <div className="px-6 py-4 space-y-3">
              <a href="#about" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white transition-colors">About</a>
              <a href="#divisions" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white transition-colors">Divisions</a>
              <a href="#projects" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white transition-colors">Projects</a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-gray-900 rounded-full border border-gray-800">
            <span className="text-sm text-gray-300">Building the Future of Digital Innovation</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The Future-Building
            <br />
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Group</span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            CODENCE is a multi-division digital innovation group that empowers developers, creators, and entrepreneurs through world-class software, stunning design, and complete business-building services.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#divisions" className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all flex items-center justify-center group">
              Explore Divisions
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a href="#contact" className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all border border-gray-800">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1 bg-white mx-auto"></div>
          </div>

          <div className="bg-gray-900/50 rounded-3xl p-8 md:p-12 border border-gray-800">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <div className="w-32 h-32 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center border-2 border-gray-700 shadow-xl">
                  <span className="text-5xl font-bold text-white">V</span>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Hello! I'm Varun</h3>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    A young and passionate student innovator who loves creating intelligent digital products that help people in real life. I'm deeply interested in AI, app development, and building software that improves the daily life of students like me.
                  </p>
                  <p>
                    I enjoy experimenting with new ideas, learning fast, and turning concepts into working applications. My mission is to develop simple, powerful tools that make studying smarter, more organized, and more enjoyable for every student.
                  </p>
                  <p className="text-white font-medium">
                    I believe great things can be built with focus, consistency, and creativity—and I'm working every day to prove it.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="p-8 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To build the most powerful ecosystem of apps, designs, and services that empower global creators and businesses.
              </p>
            </div>

            <div className="p-8 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-gray-700 transition-all">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To become a world-leading tech & design group delivering innovation across development, branding, and business creation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section id="divisions" className="py-20 px-6 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Sub-Startups</h2>
            <p className="text-gray-400 text-lg">Three specialized divisions working together to build the future</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* CODENCE DEVELOP */}
            <div className="bg-black rounded-2xl p-8 border border-gray-800 hover:border-gray-600 transition-all group">
              <div className="w-14 h-14 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-all">
                <Code className="text-blue-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">CODENCE DEVELOP</h3>
              <p className="text-gray-500 text-sm mb-4">Programming & AI Engineering</p>
              <p className="text-gray-400 mb-6">
                The powerhouse where all coding and engineering happens. We build high-performance applications using modern frameworks and advanced AI.
              </p>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">• Web development (MERN stack)</p>
                <p className="text-sm text-gray-500">• Full-stack applications</p>
                <p className="text-sm text-gray-500">• AI automation & custom tools</p>
                <p className="text-sm text-gray-500">• API systems & dashboards</p>
              </div>
            </div>

            {/* CODENCE STUDIO */}
            <div className="bg-black rounded-2xl p-8 border border-gray-800 hover:border-gray-600 transition-all group">
              <div className="w-14 h-14 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-all">
                <Palette className="text-purple-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">CODENCE STUDIO</h3>
              <p className="text-gray-500 text-sm mb-4">Design, Branding & UI/UX</p>
              <p className="text-gray-400 mb-6">
                Where creativity meets functionality. We craft beautiful, intuitive designs that elevate brands and create memorable user experiences.
              </p>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">• Brand identity & logos</p>
                <p className="text-sm text-gray-500">• UI/UX design systems</p>
                <p className="text-sm text-gray-500">• Modern design language</p>
                <p className="text-sm text-gray-500">• Visual storytelling</p>
              </div>
            </div>

            {/* CODENCE FOUNDERS */}
            <div className="bg-black rounded-2xl p-8 border border-gray-800 hover:border-gray-600 transition-all group">
              <div className="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-all">
                <Rocket className="text-green-400" size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-3">CODENCE FOUNDERS</h3>
              <p className="text-gray-500 text-sm mb-4">Store Building & Business Services</p>
              <p className="text-gray-400 mb-6">
                Complete business-building services. From store setup to tech infrastructure, we help entrepreneurs launch and scale their ventures.
              </p>
              <div className="space-y-2">
                <p className="text-sm text-gray-500">• E-commerce setup</p>
                <p className="text-sm text-gray-500">• Tech infrastructure</p>
                <p className="text-sm text-gray-500">• Business automation</p>
                <p className="text-sm text-gray-500">• Launch strategies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
            <p className="text-gray-400 text-lg">Built with passion by CODENCE DEVELOP</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* AI Student Life */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-gray-800 hover:border-gray-700 transition-all">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">AI Student Life</h3>
                  <p className="text-gray-400 text-sm">Smart Study Companion</p>
                </div>
                <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-xs font-semibold">Live</span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                An intelligent platform designed to transform how students study and organize their academic life. Features AI-powered study tools, schedule management, and productivity tracking to help students learn smarter, not harder.
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></div>
                  AI-powered study assistance
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></div>
                  Smart scheduling & reminders
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></div>
                  Progress tracking & analytics
                </div>
              </div>

              <a 
                href="https://aistudentlife.lovable.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-all group"
              >
                Launch App
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </a>
            </div>

            {/* AI Life OS */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border border-gray-800 hover:border-gray-700 transition-all">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">AI Life OS</h3>
                  <p className="text-gray-400 text-sm">Complete Life Management System</p>
                </div>
                <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-xs font-semibold">Live</span>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your personal operating system for life. Combines task management, habit tracking, goal setting, and mindfulness tools in one powerful platform. Built to help you organize, optimize, and achieve your best life.
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></div>
                  All-in-one life dashboard
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></div>
                  Habit & goal tracking
                </div>
                <div className="flex items-center text-sm text-gray-400">
                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></div>
                  Mindfulness & wellness tools
                </div>
              </div>

              <a 
                href="https://mindstone-harmony-craftbyte.lovable.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-all group"
              >
                Launch App
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </a>
            </div>
          </div>

          {/* NEXO - Featured Large */}
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 border border-gray-800 hover:border-gray-700 transition-all">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-3xl font-bold mb-2">NEXO</h3>
                <p className="text-gray-400">Real-Time Chatting App</p>
              </div>
              <span className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-full text-sm font-semibold">Live</span>
            </div>
            
            <p className="text-gray-300 text-lg mb-6 max-w-3xl leading-relaxed">
              A smooth, modern, real-time chat application designed for fast communication and clean UI. Experience seamless messaging with instant updates, sleek design, and a beautiful user interface that makes staying connected effortless.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center text-sm text-gray-400">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                Real-time messaging
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                Modern, clean interface
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                Fast & responsive
              </div>
            </div>

            <a 
              href="https://talk-nexo-hub.lovable.app/chat" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all group"
            >
              Try NEXO Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Why CODENCE */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Why CODENCE?</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'High-performance, clean-coded applications',
              'Modern black/grey design language',
              'Multiple divisions working together',
              'AI-powered development and automation',
              'Perfect for startups, students & businesses',
              'Reliable, scalable, future-ready solutions'
            ].map((item, idx) => (
              <div key={idx} className="flex items-start space-x-3 p-6 bg-black/50 rounded-xl border border-gray-800 hover:border-gray-700 transition-all">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-black text-xs font-bold">✓</span>
                </div>
                <p className="text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Build Together</h2>
          <p className="text-gray-400 text-lg mb-10">
            Ready to bring your vision to life? Get in touch with CODENCE today.
          </p>

          <a 
            href="mailto:contactcodence@gmail.com"
            className="inline-flex items-center bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-all group text-lg"
          >
            <Mail className="mr-3" size={24} />
            contactcodence@gmail.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-900">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>&copy; 2025 CODENCE. All rights reserved. Building the future, one innovation at a time.</p>
        </div>
      </footer>
    </div>
  );
}
