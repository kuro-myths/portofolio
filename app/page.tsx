'use client';

import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code2, Zap, Trophy } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const projects = [
    {
      title: 'Gelar.id',
      description: 'Platform edukasi digital untuk kebutuhan akademik dan profesional',
      tech: ['Next.js', 'Laravel', 'MySQL', 'Tailwind CSS'],
      link: '#',
      icon: '🎓',
    },
    {
      title: 'SIMPEG-SMART',
      description: 'Sistem manajemen kepegawaian terintegrasi dengan AI',
      tech: ['Laravel', 'PHP', 'MySQL', 'React'],
      link: '#',
      icon: '📊',
    },
    {
      title: 'IoT Smart Home',
      description: 'Sistem otomasi rumah pintar dengan kontrol real-time',
      tech: ['IoT', 'Arduino', 'Node.js', 'MongoDB'],
      link: '#',
      icon: '🏠',
    },
  ];

  const skills = [
    { category: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'JavaScript'] },
    { category: 'Backend', items: ['Laravel', 'PHP', 'Node.js', 'Python', 'REST API'] },
    { category: 'Database', items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase'] },
    { category: 'Tools', items: ['Git', 'Docker', 'AWS', 'Vercel', 'Linux'] },
    { category: 'Lainnya', items: ['IoT', 'AI/ML', 'Web Scraping', 'System Design'] },
  ];

  const achievements = [
    { number: '5+', label: 'Proyek Nyata' },
    { number: '10+', label: 'Teknologi' },
    { number: '75+', label: 'Sertifikat' },
    { number: '3+', label: 'Tahun Belajar' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-gray-700/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text">Rizki Habibi</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <a href="#home" className="hover:text-blue-400 transition">Home</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass border-t border-gray-700/30 p-4 flex flex-col gap-4">
            <a href="#home" className="hover:text-blue-400 transition">Home</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              <div className="mb-6 inline-block">
                <span className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-sm">
                  🚀 Developer Independen · Jember, Indonesia
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Halo, saya <span className="gradient-text">Rizki Habibi.</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Full Stack Developer · Digital Creator · Problem Solver. Membangun aplikasi web, mengeksplorasi IoT, dan mengembangkan solusi digital yang berguna.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <button className="btn-primary">
                  Jelajahi Karya
                </button>
                <button className="btn-secondary">
                  Hubungi Saya
                </button>
              </div>

              {/* Social Links */}
              <div className="flex gap-6">
                <a href="https://github.com/rizki-habibi" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/rizki-habibi" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:rizkihub7@gmail.com" className="text-gray-400 hover:text-blue-400 transition">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            {/* Right Side - Stats */}
            <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="card flex flex-col items-center justify-center py-8 delay-{idx}"
                >
                  <div className="text-4xl font-bold gradient-text mb-2">{item.number}</div>
                  <div className="text-gray-400 text-center">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 gradient-text">Proyek Unggulan</h2>
          <p className="text-gray-400 mb-12">Koleksi proyek nyata yang telah dibangun</p>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="card group cursor-pointer animate-fade-in-up delay-{idx}">
                <div className="text-4xl mb-4">{project.icon}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, tidx) => (
                    <span key={tidx} className="px-3 py-1 rounded bg-blue-500/20 text-blue-300 text-sm">
                      {tech}
                    </span>
                  ))}
                </div>

                <a href={project.link} className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition">
                  Lihat Detail <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 gradient-text">Keahlian & Teknologi</h2>
          <p className="text-gray-400 mb-12">10+ teknologi yang sudah dikuasai</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="card group animate-fade-in-up delay-{idx}">
                <div className="mb-4 p-3 rounded-lg bg-blue-500/20 w-fit group-hover:bg-blue-500/30 transition">
                  <Code2 className="text-blue-400" size={24} />
                </div>
                <h3 className="font-bold mb-3 text-lg">{skill.category}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, iidx) => (
                    <li key={iidx} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card py-16 border-blue-500/50">
            <Trophy className="mx-auto mb-6 text-blue-400" size={48} />
            <h2 className="text-4xl font-bold mb-6">Siap untuk Kolaborasi?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Saya terbuka untuk remote job, beasiswa kuliah, atau proyek kolaborasi yang serius. Mari kita ciptakan sesuatu yang luar biasa bersama.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/62882009725053" target="_blank" rel="noopener noreferrer" className="btn-primary">
                WhatsApp Saya
              </a>
              <a href="mailto:rizkihub7@gmail.com" className="btn-secondary">
                Kirim Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700/30 py-8 px-6 glass">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2026 Rizki Habibi. Dibuat dengan ❤️ menggunakan Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
